// Retest of BUG-1 (two crosses) / BUG-2 (cross contrast in dark) for Tidsmaskinen wrong-answer blanks.
// Run from repo root: node tests/tids-cross-retest.mjs [--timeout]   (--timeout adds a real 20 s "Med tid" expiry run)
import { launch, openGame, sleep } from './lib/harness.mjs';
import path from 'node:path';
const FILE = path.resolve('tidsmaskinen/index.html');
const SHOT = path.resolve('docs/redesign/screenshots/tidsmaskinen');
const browser = await launch();
// file:// shares one localStorage; isolate every page in its own context so the dark toggle does not leak between runs
browser.newPage = async () => { const c = await browser.createBrowserContext(); return c.newPage(); };
const norm = s => String(s).toLowerCase().replace(/[.!?]+$/, '').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
const chan = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const rgba = c => c.match(/[\d.]+/g).map(Number);
const lum = ([r, g, b]) => 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
const ratio = (a, b) => { const [x, y] = [lum(rgba(a)), lum(rgba(b))].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const results = [];
const R = (name, ok, ev) => { results.push({ name, ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + '  :: ' + JSON.stringify(ev)); };

const info = () => [...document.querySelectorAll('#item-host .blank')].map(b => {
  const cs = getComputedStyle(b), bf = getComputedStyle(b, '::before'), af = getComputedStyle(b, '::after');
  return { cls: b.className, text: b.textContent, dataN: b.getAttribute('data-n'), color: cs.color, bg: cs.backgroundColor,
    bfContent: bf.content, bfColor: bf.color, bfBg: bf.backgroundColor, afContent: af.content };
});
const crosses = b => (b.bfContent.match(/✗/g) || []).length + (b.afContent.match(/✗/g) || []).length + (b.text.match(/✗/g) || []).length;
const lookup = () => {
  const host = document.getElementById('item-host'); const s = host.querySelector('.sentence'); if (!s) return null;
  const text = s.textContent.replace(/\s+/g, ' ').trim(); const ctxEl = host.querySelector('.evidence'); const ctx = ctxEl ? ctxEl.textContent.trim() : '';
  const nm = x => x.replace(/_{2,}/g, '?').replace(/\s+/g, ' ').trim();
  for (const arr of Object.values(window.TIDS_DATA)) for (const it of arr) if (nm(it.sentence) === text && (it.context || '').trim() === ctx) return it;
  return null;
};
const opts = () => [...document.querySelectorAll('#item-host .options .opt')].map(b => b.getAttribute('data-value'));
const clickOpt = (page, i) => page.evaluate(k => document.querySelectorAll('#item-host .options .opt')[k].click(), i);
const shot = async (page, name) => { await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' })); const h = await page.$('#item-host .target'); await h.screenshot({ path: path.join(SHOT, name + '.png') }); };
async function boot(mode, { dark, scheme, pre } = {}) {
  const { page, issues } = await openGame(browser, FILE, { viewport: 'mobile', colorScheme: scheme });
  if (pre) { await page.evaluate(pre); await page.reload({ waitUntil: 'load' }); await sleep(1500); }
  await page.evaluate(() => scrollTo(0, 0));
  if (dark) { await page.evaluate(() => document.getElementById('btn-dark').click()); await sleep(200); }
  await page.evaluate(i => document.querySelectorAll('#mode-list .mode-btn')[i].click(), mode);
  return { page, issues };
}
const play = async (page, timed) => {
  if (timed) await page.evaluate(() => document.querySelector('#pace-list .chip[data-pace=timed]').click());
  await page.evaluate(() => document.getElementById('btn-play').click()); await sleep(300);
};
const themeOf = page => page.evaluate(() => `data-theme=${document.documentElement.getAttribute('data-theme')} prefersDark=${matchMedia('(prefers-color-scheme: dark)').matches}`);
// A blank with an opaque own background, or the ::before circle bg when it has one
const effBg = b => (b.bfBg && !b.bfBg.startsWith('rgba(0, 0, 0, 0)') ? b.bfBg : b.bg);

const COMBOS = [['light', {}], ['dark-toggle', { dark: true }], ['dark-prefers', { scheme: 'dark' }]];
// ---- mode 1 (simple blank), wrong answer
for (const [label, o] of COMBOS) {
  const { page, issues } = await boot(0, o); await play(page, false);
  const it = await page.evaluate(lookup);
  const op = await page.evaluate(opts);
  const acc = [it.correct, ...(it.accepted_answers || [])].filter(Boolean).map(norm);
  await clickOpt(page, op.findIndex(v => !acc.includes(norm(v)))); await sleep(250);
  const [b] = await page.evaluate(info);
  const th = await themeOf(page);
  const cross = b.bfContent.includes('✗') ? b.bfColor : null;
  R(`m1 ${label} wrong: exactly ONE cross glyph`, crosses(b) === 1 && !b.afContent.includes('✗'), { th, cls: b.cls, text: b.text, before: b.bfContent, after: b.afContent });
  const cr = cross ? ratio(cross, effBg(b)) : 0;
  R(`m1 ${label} wrong: cross colour vs blank bg >= 4.5`, cr >= 4.5, { cross, bg: effBg(b), ratio: +cr.toFixed(2) });
  const tr = ratio(b.color, effBg(b));
  R(`m1 ${label} wrong: answer text vs blank bg >= 4.5`, tr >= 4.5, { text: b.color, bg: effBg(b), ratio: +tr.toFixed(2) });
  R(`m1 ${label} wrong: zero console issues`, issues.length === 0, issues);
  await shot(page, `retest-m1-wrong-${label}-390`);
  await page.close();
}
// ---- real timeout (optional, ~20 s each)
if (process.argv.includes('--timeout')) {
  for (const [label, o] of [['light', {}], ['dark-toggle', { dark: true }]]) {
    const { page, issues } = await boot(0, { ...o, pre: () => localStorage.setItem('tidsmaskinen:totalCorrect', '25') }); await play(page, true);
    let slip = null;
    for (let i = 0; i < 260 && !slip; i++) { await sleep(100); slip = await page.evaluate(() => { const s = document.querySelector('#item-host .slip'); return s ? s.innerText.slice(0, 80) : null; }); }
    const [b] = await page.evaluate(info);
    const cross = b.bfContent.includes('✗') ? b.bfColor : null;
    const cr = cross ? ratio(cross, effBg(b)) : 0;
    R(`m1 timeout ${label}: slip + exactly ONE cross + cross>=4.5 + text>=4.5`, /Tiden er gået/.test(slip || '') && crosses(b) === 1 && cr >= 4.5 && ratio(b.color, effBg(b)) >= 4.5, { slip, cls: b.cls, text: b.text, before: b.bfContent, after: b.afContent, crossRatio: +cr.toFixed(2), bg: effBg(b) });
    R(`m1 timeout ${label}: zero console issues`, issues.length === 0, issues);
    await shot(page, `retest-m1-timeout-${label}-390`);
    await page.close();
  }
}
// ---- mode 6 (numbered circle blanks), 2-blank item, wrong at slot 0 or 1
async function twoBlank(label, o, wrongSlot) {
  for (let attempt = 0; attempt < 15; attempt++) {
    const { page, issues } = await boot(5, o); await play(page, false);
    let found = false;
    for (let g = 0; g < 12; g++) {
      if (await page.evaluate(() => !document.getElementById('summary-screen').classList.contains('hidden'))) break;
      const n = await page.evaluate(() => document.querySelectorAll('#item-host .blank').length);
      const it = await page.evaluate(lookup); if (!it) break;
      if (n >= 2) { found = true; break; }
      const k = await page.evaluate(() => document.getElementById('progress-count').textContent);
      const op = await page.evaluate(opts); const acc = it.slots[0].accepted_answers.map(norm);
      await clickOpt(page, op.findIndex(v => acc.includes(norm(v))));
      for (let t = 0; t < 40; t++) { await sleep(100); if ((await page.evaluate(() => document.getElementById('progress-count').textContent)) !== k) break; }
      await sleep(150);
    }
    if (!found) { await page.close(); continue; }
    const it = await page.evaluate(lookup);
    for (let si = 0; si < 2; si++) {
      const op = await page.evaluate(opts); const acc = it.slots[si].accepted_answers.map(norm);
      if (si === wrongSlot) { await clickOpt(page, op.findIndex(v => !acc.includes(norm(v)))); break; }
      await clickOpt(page, op.findIndex(v => acc.includes(norm(v)))); await sleep(700);
    }
    await sleep(250);
    const bl = await page.evaluate(info); const th = await themeOf(page);
    console.log('   ', label, th);
    bl.forEach((b, i) => console.log(`    blank${i + 1}`, JSON.stringify({ cls: b.cls, text: b.text, dataN: b.dataN, before: b.bfContent, bfColor: b.bfColor, bfBg: b.bfBg, after: b.afContent, bg: b.bg })));
    const wrongs = bl.filter(b => /done-wrong/.test(b.cls));
    R(`m6 ${label}: >=1 done-wrong blank, each has exactly ONE cross glyph (no ::after)`, wrongs.length > 0 && wrongs.every(b => crosses(b) === 1 && !b.afContent.includes('✗')), wrongs.map(b => ({ text: b.text, before: b.bfContent, after: b.afContent })));
    R(`m6 ${label}: every done-wrong cross vs its own bg >= 4.5`, wrongs.every(b => ratio(b.bfColor, effBg(b)) >= 4.5), wrongs.map(b => ({ dataN: b.dataN, fg: b.bfColor, bg: effBg(b), ratio: +ratio(b.bfColor, effBg(b)).toFixed(2) })));
    R(`m6 ${label}: every done-wrong answer text vs blank bg >= 4.5`, wrongs.every(b => ratio(b.color, b.bg) >= 4.5), wrongs.map(b => ({ fg: b.color, bg: b.bg, ratio: +ratio(b.color, b.bg).toFixed(2) })));
    R(`m6 ${label}: zero console issues`, issues.length === 0, issues);
    await shot(page, `retest-m6-${label}-390`);
    await page.close(); return;
  }
  R(`m6 ${label}: could not reach a 2-blank item`, false, {});
}
for (const [label, o] of COMBOS) {
  await twoBlank(`slot1wrong-${label}`, o, 0);
  await twoBlank(`slot2wrong-${label}`, o, 1);
}
const fails = results.filter(r => !r.ok);
console.log(`\nSUMMARY ${results.length - fails.length}/${results.length} PASS`, fails.map(f => f.name));
await browser.close();
process.exit(fails.length ? 1 : 0);
