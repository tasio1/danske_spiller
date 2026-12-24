import { launch, openGame, sleep } from './lib/harness.mjs';
import path from 'node:path';
const FILE = path.resolve('tidsmaskinen/index.html');
const SHOT = path.resolve('docs/redesign/screenshots/tidsmaskinen');
const browser = await launch();
browser.newPage = async () => { const c = await browser.createBrowserContext(); return c.newPage(); };
const norm = s => String(s).toLowerCase().replace(/[.!?]+$/, '').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
const lum = (r, g, b) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const parse = c => c.match(/[\d.]+/g).map(Number);
const ratio = (a, b) => { const A = parse(a), B = parse(b); const l1 = lum(...A.slice(0, 3)), l2 = lum(...B.slice(0, 3)); const [x, y] = [l1, l2].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const info = () => [...document.querySelectorAll('#item-host .blank')].map(b => {
  const cs = getComputedStyle(b), bf = getComputedStyle(b, '::before'), af = getComputedStyle(b, '::after');
  return { cls: b.className, text: b.textContent, dataN: b.getAttribute('data-n'), color: cs.color, bg: cs.backgroundColor,
    bfContent: bf.content, bfColor: bf.color, bfBg: bf.backgroundColor, bfDisplay: bf.display, afContent: af.content };
});
const lookup = () => {
  const host = document.getElementById('item-host'); const s = host.querySelector('.sentence'); if (!s) return null;
  const text = s.textContent.replace(/\s+/g, ' ').trim(); const ctxEl = host.querySelector('.evidence'); const ctx = ctxEl ? ctxEl.textContent.trim() : '';
  const nm = x => x.replace(/_{2,}/g, '?').replace(/\s+/g, ' ').trim();
  for (const arr of Object.values(window.TIDS_DATA)) for (const it of arr) if (nm(it.sentence) === text && (it.context || '').trim() === ctx) return it;
  return null;
};
const opts = () => [...document.querySelectorAll('#item-host .options .opt')].map(b => b.getAttribute('data-value'));
async function clickOpt(page, idx) { await page.evaluate(i => document.querySelectorAll('#item-host .options .opt')[i].click(), idx); }
async function shot(page, name) { await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' })); const h = await page.$('#item-host .target'); const f = path.join(SHOT, name + '.png'); await h.screenshot({ path: f }); return f; }
async function boot(mode, theme, scheme) {
  const { page, issues } = await openGame(browser, FILE, { viewport: 'mobile', colorScheme: scheme });
  await page.evaluate(() => scrollTo(0, 0));
  if (theme === 'dark') { await page.evaluate(() => document.getElementById('btn-dark').click()); await sleep(200); }
  await page.evaluate(i => document.querySelectorAll('#mode-list .mode-btn')[i].click(), mode);
  await page.evaluate(() => document.getElementById('btn-play').click());
  await sleep(300);
  return { page, issues };
}
function crosses(b) { return (b.bfContent.match(/✗/g) || []).length + (b.afContent.match(/✗/g) || []).length + (b.text.match(/✗/g) || []).length; }
const out = [];
const R = (name, ok, ev) => { out.push({ name, ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + '  :: ' + JSON.stringify(ev)); };

const MC_ONLY = process.argv.includes('--m6only') ? [] : [0, 1, 2, 3, 4, 6, 7, 8];
for (const [theme, scheme, label] of [['light', 'light', 'light'], ['dark', undefined, 'dark-toggle'], ['light', 'dark', 'dark-prefers']]) {
  for (const mode of MC_ONLY) {
    const { page, issues } = await boot(mode, theme, scheme);
    const th = await page.evaluate(() => document.documentElement.getAttribute('data-theme') + '|' + matchMedia('(prefers-color-scheme: dark)').matches);
    const it = await page.evaluate(lookup);
    if (!it) { R(`m${mode + 1} ${label}: lookup`, false, {}); await page.close(); continue; }
    const o = await page.evaluate(opts);
    const acc = [it.correct, ...(it.accepted_answers || [])].filter(Boolean).map(norm);
    const bad = o.findIndex(v => !acc.includes(norm(v)));
    await clickOpt(page, bad); await sleep(200);
    const b = (await page.evaluate(info))[0];
    const cross = b.bfContent.includes('✗') ? b.bfColor : null;
    const cr = cross ? ratio(cross, b.bg) : 0, tr = ratio(b.color, b.bg);
    R(`m${mode + 1} ${label} wrong: exactly ONE cross; cross>=4.5; text>=4.5`, crosses(b) === 1 && cr >= 4.5 && tr >= 4.5, { th, cls: b.cls, text: b.text, bf: b.bfContent, bfColor: b.bfColor, af: b.afContent, bg: b.bg, textColor: b.color, crossRatio: cr.toFixed(2), textRatio: tr.toFixed(2) });
    if (mode === 0) await shot(page, `fix-wrong-blank-${label}-390`);
    const slipNotes = await page.evaluate(() => document.querySelectorAll('#item-host .slip .note').length);
    R(`m${mode + 1} ${label}: one note`, slipNotes === 1, slipNotes);
    R(`m${mode + 1} ${label}: zero console issues`, issues.length === 0, issues);
    await page.close();
    const c = await boot(mode, theme, scheme);
    const it2 = await c.page.evaluate(lookup); const o2 = await c.page.evaluate(opts);
    const acc2 = [it2.correct, ...(it2.accepted_answers || [])].filter(Boolean).map(norm);
    await clickOpt(c.page, o2.findIndex(v => acc2.includes(norm(v)))); await sleep(120);
    const cb = (await c.page.evaluate(info))[0];
    R(`m${mode + 1} ${label} correct (sanity): marker + text contrast`, /done-correct/.test(cb.cls), { bf: cb.bfContent, bfColor: cb.bfColor, bg: cb.bg, text: cb.color, markRatio: ratio(cb.bfColor, cb.bg).toFixed(2), textRatio: ratio(cb.color, cb.bg).toFixed(2) });
    if (mode === 0) await shot(c.page, `fix-correct-blank-${label}-390`);
    await c.page.close();
  }
}

const markBg = b => (b.bfBg.startsWith('rgba(0, 0, 0, 0)') ? b.bg : b.bfBg);
async function twoBlank(theme, scheme, wrongSlot, label) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const { page, issues } = await boot(5, theme, scheme);
    let found = false;
    for (let g = 0; g < 12; g++) {
      const n = await page.evaluate(() => document.querySelectorAll('#item-host .blank').length);
      if (await page.evaluate(() => !document.getElementById('summary-screen').classList.contains('hidden'))) break;
      const it = await page.evaluate(lookup); if (!it) break;
      if (n >= 2) { found = true; break; }
      const k = await page.evaluate(() => document.getElementById('progress-count').textContent);
      const o = await page.evaluate(opts); const acc = it.slots[0].accepted_answers.map(norm);
      await clickOpt(page, o.findIndex(v => acc.includes(norm(v))));
      for (let t = 0; t < 40; t++) { await sleep(100); if ((await page.evaluate(() => document.getElementById('progress-count').textContent)) !== k) break; }
      await sleep(150);
    }
    if (!found) { await page.close(); continue; }
    const it = await page.evaluate(lookup);
    for (let si = 0; si < 2; si++) {
      const o = await page.evaluate(opts); const acc = it.slots[si].accepted_answers.map(norm);
      const right = o.findIndex(v => acc.includes(norm(v))), bad = o.findIndex(v => !acc.includes(norm(v)));
      if (si === wrongSlot) { await clickOpt(page, bad); break; }
      await clickOpt(page, right); await sleep(700);
    }
    await sleep(200);
    const bl = await page.evaluate(info);
    const th = await page.evaluate(() => document.documentElement.getAttribute('data-theme') + '|' + matchMedia('(prefers-color-scheme: dark)').matches);
    for (const [i, b] of bl.entries()) {
      console.log(`  ${label} blank${i + 1}`, JSON.stringify({ th, cls: b.cls, text: b.text, bf: b.bfContent, bfColor: b.bfColor, bfBg: b.bfBg, af: b.afContent, bg: b.bg, textColor: b.color, markRatio: ratio(b.bfColor, markBg(b)).toFixed(2), textRatio: ratio(b.color, b.bg).toFixed(2), crosses: crosses(b) }));
    }
    await shot(page, `fix-mode6-${label}-390`);
    const ctl = await page.evaluate(() => { let removed = 0; for (const ss of document.styleSheets) { let rules; try { rules = ss.cssRules; } catch (e) { continue; } for (let i = rules.length - 1; i >= 0; i--) if (rules[i].selectorText === '.blank.done-wrong::before') { ss.deleteRule(i); removed++; } } return removed; });
    const bl2 = await page.evaluate(info);
    console.log('  CONTROL (rule deleted, removed=' + ctl + ')', JSON.stringify(bl2.map(b => ({ cls: b.cls.split(' ')[2], bfColor: b.bfColor, bfBg: b.bfBg, markRatio: ratio(b.bfColor, markBg(b)).toFixed(2) }))));
    await shot(page, `fix-mode6-${label}-control-390`);
    const wrongs = bl.filter(b => /done-wrong/.test(b.cls));
    R(`m6 ${label}: every done-wrong blank has exactly 1 cross glyph, marker contrast>=4.5`, wrongs.length > 0 && wrongs.every(b => crosses(b) === 1 && ratio(b.bfColor, markBg(b)) >= 4.5), bl.map(b => ({ cls: b.cls, bfColor: b.bfColor, bfBg: b.bfBg })));
    R(`m6 ${label}: zero console issues`, issues.length === 0, issues);
    await page.close();
    return;
  }
  R(`m6 ${label}: could not reach 2-blank item in 12 rounds`, false, {});
}
for (const [theme, scheme, label] of [['light', 'light', 'light'], ['dark', undefined, 'dark-toggle']]) {
  await twoBlank(theme, scheme, 0, `slot1wrong-${label}`);
  await twoBlank(theme, scheme, 1, `slot2wrong-${label}`);
}
console.log('\nSUMMARY', out.filter(x => x.ok).length + '/' + out.length, 'fails:', out.filter(x => !x.ok).map(x => x.name));
await browser.close();
