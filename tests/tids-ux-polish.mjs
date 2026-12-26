// Gate spec for PROGRESS task tids-ux-polish (tidsmaskinen). Run from repo root:
//   node tests/tids-ux-polish.mjs [--only=item1,item2,item3,item4,item5,base] [--slow]
// Screenshots -> docs/redesign/screenshots/tidsmaskinen/ux-*.png (clip/element shots, small).
import { launch, openGame, sleep, hasHorizontalOverflow, smallTapTargets, focusRingProblems, unlabelledButtons, lowContrast, VIEWPORTS } from './lib/harness.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'tidsmaskinen', 'index.html');
const ADV = path.join(ROOT, 'adverbs.html');
const HOME = path.join(ROOT, 'index.html');
const SHOTDIR = path.join(ROOT, 'docs', 'redesign', 'screenshots', 'tidsmaskinen');
fs.mkdirSync(SHOTDIR, { recursive: true });
const ONLY = (process.argv.find(a => a.startsWith('--only=')) || '').replace('--only=', '').split(',').filter(Boolean);
const want = s => !ONLY.length || ONLY.includes(s);

const results = [];
const rec = (name, ok, ev) => { results.push({ name, ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (ev !== undefined ? '  :: ' + String(typeof ev === 'string' ? ev : JSON.stringify(ev)).slice(0, 900) : '')); };
const note = (name, ev) => console.log('NOTE ' + name + ' :: ' + String(typeof ev === 'string' ? ev : JSON.stringify(ev)).slice(0, 1200));
const norm = s => String(s).toLowerCase().replace(/[.!?]+$/, '').replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim();
const MODES = ['present_vs_preterite','preterite_vs_perfect','pluperfect','future','modal','conditional','infinitive','passive','imperative'];

const browser = await launch();
// every page in its own context: file:// shares one localStorage origin otherwise
const origNewPage = browser.newPage.bind(browser);
browser.newPage = async () => { const c = await browser.createBrowserContext(); return c.newPage(); };

const ELSHOT = async (page, sel, name) => {
  const h = await page.$(sel); if (!h) return null;
  const f = path.join(SHOTDIR, 'ux-' + name + '.png');
  await h.screenshot({ path: f });
  return f;
};
const VPSHOT = async (page, name) => { const f = path.join(SHOTDIR, 'ux-' + name + '.png'); await page.screenshot({ path: f }); return f; };

// ---- in-page: find current item in TIDS_DATA by learner-visible text
const lookupFn = () => {
  const host = document.getElementById('item-host');
  const s = host.querySelector('.sentence'); if (!s) return null;
  const text = s.textContent.replace(/\s+/g, ' ').trim();
  const ctxEl = host.querySelector('.evidence'); const ctx = ctxEl ? ctxEl.textContent.trim() : '';
  const nm = x => x.replace(/_{2,}/g, '?').replace(/\s+/g, ' ').trim();
  for (const arr of Object.values(window.TIDS_DATA)) for (const it of arr) if (nm(it.sentence) === text && (it.context || '').trim() === ctx) return it;
  return null;
};
const optsFn = () => [...document.querySelectorAll('#item-host .options .opt')].map(b => b.getAttribute('data-value'));
const keyOf = () => (document.getElementById('progress-count') || {}).textContent + '|' + ((document.querySelector('#item-host .evidence') || {}).textContent || '');

const blankInfo = () => [...document.querySelectorAll('#item-host .blank')].map(b => {
  const a = getComputedStyle(b, '::after'), bf = getComputedStyle(b, '::before'), cs = getComputedStyle(b);
  const r = b.getBoundingClientRect();
  return { cls: b.className, text: b.textContent, dataN: b.getAttribute('data-n'), aria: b.getAttribute('aria-label'),
    afterContent: a.content, afterColor: a.color, color: cs.color, bg: cs.backgroundColor,
    beforeContent: bf.content, beforeDisplay: bf.display, beforeBg: bf.backgroundColor, beforeColor: bf.color, beforeW: bf.width, beforeH: bf.height, beforeFont: bf.fontSize,
    rect: { w: Math.round(r.width), h: Math.round(r.height) } };
});

// the cross glyph may be rendered via ::before or ::after depending on implementation; pick whichever pseudo actually has it
const crossGlyph = b => /✗/.test(b.beforeContent) ? { content: b.beforeContent, color: b.beforeColor } : { content: b.afterContent, color: b.afterColor };

const measure = () => {
  const bar = document.querySelector('.sd-bar'); const br = bar ? bar.getBoundingClientRect() : { bottom: 0 };
  const tl = document.querySelector('#item-host .tl'); const tr = tl ? tl.getBoundingClientRect() : null;
  const play = document.getElementById('play-screen').getBoundingClientRect();
  const a = document.activeElement; const ar = a.getBoundingClientRect();
  // mode-3 build step keeps the answered choice step's .opt buttons in the DOM, so prefer the tile bank's first tile when tiles exist
  const first = document.querySelector('#item-host .tile') ? document.querySelector('#item-host .tile') : document.querySelector('#item-host .options .opt');
  return { barPos: bar ? getComputedStyle(bar).position : null, barBottom: Math.round(br.bottom), barVar: getComputedStyle(document.documentElement).getPropertyValue('--sd-bar-h').trim(),
    tlTop: tr ? Math.round(tr.top) : null, playTop: Math.round(play.top), scrollY: Math.round(scrollY), innerH: innerHeight,
    docH: document.documentElement.scrollHeight,
    activeIsFirst: a === first, activeCls: a.className, activeTop: Math.round(ar.top), activeBottom: Math.round(ar.bottom) };
};

async function startMode(page, mi, { timed = false } = {}) {
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate(i => document.querySelectorAll('#mode-list .mode-btn')[i].click(), mi);
  if (timed) await page.evaluate(() => document.querySelector('#pace-list .chip[data-pace=timed]').click());
  await page.evaluate(() => document.getElementById('btn-play').click());
  await sleep(250);
}

// Answer current item. wrong: 'none' | 'first' | 'last'
async function answer(page, wrong) {
  const info = await page.evaluate(() => {
    const it = (window.__lookup = null, null); return null;
  });
  const item = await page.evaluate(lookupFn);
  if (!item) return { err: 'lookup' };
  if (item.slots) {
    const n = item.slots.length;
    for (let si = 0; si < n; si++) {
      const opts = await page.evaluate(optsFn);
      const acc = item.slots[si].accepted_answers.map(norm);
      const right = opts.findIndex(v => acc.includes(norm(v)));
      const bad = opts.findIndex(v => !acc.includes(norm(v)));
      const useWrong = (wrong === 'first' && si === 0) || (wrong === 'last' && si === n - 1);
      const idx = useWrong ? bad : right;
      await page.evaluate(i => document.querySelectorAll('#item-host .options .opt')[i].click(), idx);
      if (useWrong) return { item, wrong: true };
      if (si < n - 1) await sleep(650);
    }
    return { item, wrong: false };
  }
  const opts = await page.evaluate(optsFn);
  const acc = [item.correct, ...(item.accepted_answers || [])].filter(Boolean).map(norm);
  const right = opts.findIndex(v => acc.includes(norm(v)));
  const bad = opts.findIndex(v => !acc.includes(norm(v)));
  const idx = wrong !== 'none' ? bad : right;
  await page.evaluate(i => document.querySelectorAll('#item-host .options .opt')[i].click(), idx);
  return { item, wrong: wrong !== 'none' };
}

async function toNext(page, wasWrong, prevKey) {
  if (wasWrong) {
    await sleep(150);
    await page.evaluate(() => { const b = [...document.querySelectorAll('#item-host .slip .btn')].find(x => /Videre/.test(x.textContent)); if (b) b.click(); });
  }
  for (let i = 0; i < 40; i++) {
    await sleep(100);
    const st = await page.evaluate(() => ({ sum: !document.getElementById('summary-screen').classList.contains('hidden'), key: (document.getElementById('progress-count') || {}).textContent + '|' + ((document.querySelector('#item-host .evidence') || {}).textContent || '') }));
    if (st.sum) return 'summary';
    if (st.key && st.key !== prevKey) { await sleep(120); return 'item'; }
  }
  return 'timeout';
}

async function bootFresh(viewport, { colorScheme, reducedMotion, init, file = FILE, prep } = {}) {
  const { page, issues } = await openGame(browser, file, { viewport, colorScheme, reducedMotion, init });
  if (prep) { await page.evaluate(prep); await page.reload({ waitUntil: 'load' }); await sleep(1500); }
  return { page, issues };
}
const UNLOCK = () => { localStorage.setItem('tidsmaskinen:totalCorrect', '25'); };

// ============================================================ ITEM 1
if (want('item1')) {
  console.log('\n=== ITEM 1: red cross on correct answer in blank (wrong / timeout) ===');
  // light, Træning, mode 0, 390
  let { page, issues } = await bootFresh('mobile');
  await startMode(page, 0);
  const k0 = await page.evaluate(keyOf);
  const pre = await page.evaluate(blankInfo);
  rec('item1: unanswered blank has no cross (::after none/empty)', pre.length === 1 && /^(none|normal|"")$/.test(pre[0].afterContent), pre[0]);
  // correct answer first: no cross on done-correct
  let r = await answer(page, 'none');
  await sleep(80);
  const bc = await page.evaluate(blankInfo);
  rec('item1: correct answer -> blank is done-correct, NO cross', /done-correct/.test(bc[0].cls) && /^(none|normal|"")$/.test(bc[0].afterContent), bc[0]);
  await toNext(page, false, k0);
  const k1 = await page.evaluate(keyOf);
  r = await answer(page, 'first');
  await sleep(150);
  const bw = await page.evaluate(blankInfo);
  const correctText = r.item.correct || r.item.accepted_answers?.[0];
  const reveal = await page.evaluate(() => document.querySelector('#item-host .opt.reveal-correct .otxt')?.textContent);
  rec('item1: wrong answer -> blank shows CORRECT answer text', norm(bw[0].text) === norm(reveal || '') && norm(bw[0].text) === norm(correctText), { blank: bw[0].text, reveal, correctText });
  const glyphW = crossGlyph(bw[0]);
  rec('item1: wrong answer -> blank has done-wrong + cross glyph contains U+2717', /done-wrong/.test(bw[0].cls) && /✗/.test(glyphW.content), bw[0]);
  const lumL = c => { const [r, g, b] = c.match(/[0-9.]+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratioL = (a, b) => { const [l1, l2] = [lumL(a), lumL(b)].sort((x, y) => y - x); return (l1 + 0.05) / (l2 + 0.05); };
  const [cr, cg, cb] = glyphW.color.match(/[0-9.]+/g).map(Number);
  rec('item1 light: cross is red-dominant and >=4.5:1 against blank bg', cr > cg + 40 && cr > cb + 40 && ratioL(glyphW.color, bw[0].bg) >= 4.5, { afterColor: glyphW.color, bg: bw[0].bg, ratio: ratioL(glyphW.color, bw[0].bg).toFixed(2) });
  rec('item1 light: NOT a duplicate glyph (count of cross glyphs in blank incl. pseudo-elements == 1)', ((bw[0].beforeContent.match(/✗/g) || []).length + (bw[0].afterContent.match(/✗/g) || []).length + (bw[0].text.match(/✗/g) || []).length) === 1, { before: bw[0].beforeContent, after: bw[0].afterContent });
  await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' }));
  note('item1 shot light', await ELSHOT(page, '#item-host .target', 'item1-wrong-blank-light-390'));
  note('item1 shot viewport light', await VPSHOT(page, 'item1-wrong-light-390'));
  // dark
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate(() => document.getElementById('btn-dark').click());
  await sleep(250);
  const theme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  const bwd = await page.evaluate(blankInfo);
  const lumC = c => { const [r, g, b] = c.match(/[\d.]+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const bgDark = await page.evaluate(() => { for (let e = document.querySelector('#item-host .blank'); e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; const m = c.match(/[\d.]+/g).map(Number); if ((m[3] ?? 1) > 0.9) return c; } return 'rgb(255,255,255)'; });
  const ratio = (a, b) => { const [l1, l2] = [lumC(a), lumC(b)].sort((x, y) => y - x); return (l1 + 0.05) / (l2 + 0.05); };
  const glyphD = crossGlyph(bwd[0]);
  rec('item1 dark: data-theme=dark, cross colour readable (>=4.5:1 vs panel bg)', theme === 'dark' && ratio(glyphD.color, bwd[0].bg) >= 4.5, { theme, afterColor: glyphD.color, bg: bwd[0].bg, ratio: ratio(glyphD.color, bwd[0].bg).toFixed(2) });
  await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' }));
  note('item1 shot dark', await ELSHOT(page, '#item-host .target', 'item1-wrong-blank-dark-390'));
  // slip content: exactly one note + waits for input
  const slip = await page.evaluate(() => { const s = document.querySelector('#item-host .slip'); return s ? { notes: s.querySelectorAll('.note').length, text: s.innerText.slice(0, 200) } : null; });
  rec('item1: slip present, exactly one note, waits for input (still on same item after 1.2 s)', await (async () => { await sleep(1200); return (await page.evaluate(keyOf)) === k1; })() && slip && slip.notes === 1, slip);
  rec('item1: zero console issues', issues.length === 0, issues);
  await page.close();

  // Mode 6 wrong at slot 1 -> both blanks ✗
  ({ page, issues } = await bootFresh('mobile'));
  await startMode(page, 5);
  for (let g = 0; g < 60 && (await page.evaluate(blankInfo)).length < 2; g++) { const pk = await page.evaluate(keyOf); const aa = await answer(page, 'none'); await toNext(page, false, pk); }
  r = await answer(page, 'first');
  await sleep(150);
  const b6 = await page.evaluate(blankInfo);
  rec('item1 mode6: wrong at slot 1 -> both blanks done-wrong with U+2717', b6.length === 2 && b6.every(b => /done-wrong/.test(b.cls) && /✗/.test(crossGlyph(b).content)), b6.map(b => ({ cls: b.cls, text: b.text, glyph: crossGlyph(b).content })));
  if (b6.length === 2) {
    await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' }));
    note('item1 mode6 shot', await ELSHOT(page, '#item-host .target', 'item1-mode6-wrong-390'));
  }
  await page.close();

  // Timeout (Med tid)
  ({ page, issues } = await bootFresh('mobile', { prep: UNLOCK }));
  const paceState = await page.evaluate(() => [...document.querySelectorAll('#pace-list .chip')].map(c => c.getAttribute('aria-disabled') + ':' + c.getAttribute('aria-pressed')).join());
  note('timed pace chips after unlock', paceState);
  await startMode(page, 0, { timed: true });
  const timerShown = await page.evaluate(() => { const t = document.getElementById('timer'); return { hidden: t.classList.contains('hidden'), text: t.textContent }; });
  rec('item1 timeout: Med tid active, timer visible', !timerShown.hidden && /\d+ s/.test(timerShown.text), timerShown);
  const t0 = Date.now();
  let slipT = null;
  for (let i = 0; i < 260; i++) { await sleep(100); slipT = await page.evaluate(() => { const s = document.querySelector('#item-host .slip'); return s ? s.innerText.slice(0, 200) : null; }); if (slipT) break; }
  const bt = await page.evaluate(blankInfo);
  const revealT = await page.evaluate(() => document.querySelector('#item-host .opt.reveal-correct .otxt')?.textContent);
  rec('item1 timeout: after ~20 s slip "Tiden er gået" appears', !!slipT && /Tiden er gået/.test(slipT) && (Date.now() - t0) > 18000, { ms: Date.now() - t0, slipT });
  rec('item1 timeout: blank shows correct answer in done-wrong with U+2717', bt.length === 1 && /done-wrong/.test(bt[0].cls) && /✗/.test(crossGlyph(bt[0]).content) && norm(bt[0].text) === norm(revealT || ''), { blank: bt[0], revealT });
  await page.evaluate(() => document.querySelector('#item-host .target').scrollIntoView({ block: 'center' }));
  note('item1 timeout shot', await ELSHOT(page, '#item-host .target', 'item1-timeout-blank-390'));
  note('item1 timeout viewport shot', await VPSHOT(page, 'item1-timeout-390'));
  rec('item1 timeout: zero console issues', issues.length === 0, issues);
  await page.close();
}

// ============================================================ ITEM 2
if (want('item2')) {
  console.log('\n=== ITEM 2: first-option focus does not hide timeline under sticky bar (360) ===');
  const runMode = async (page, mi, nItems, label) => {
    await startMode(page, mi);
    const rows = [];
    let prev = await page.evaluate(keyOf);
    for (let i = 0; i < nItems; i++) {
      const m = await page.evaluate(measure);
      m.i = i; m.label = label;
      rows.push(m);
      const a = await answer(page, i % 3 === 1 ? 'first' : 'none');
      if (a.err) { rows.push({ err: a.err }); break; }
      const nx = await toNext(page, a.wrong, prev);
      if (nx !== 'item') break;
      prev = await page.evaluate(keyOf);
    }
    return rows;
  };
  const judge = rows => rows.filter(r => !r.err).map(r => ({ ok: r.tlTop === null || r.tlTop >= r.barBottom - 1, ...r }));
  for (const vp of ['small', 'mobile']) {
    const { page, issues } = await bootFresh(vp);
    const all = [];
    for (let mi = 0; mi < 9; mi++) {
      if (mi === 2) { // mode 3 incl. build step: play 8 correct then measure build start
        await startMode(page, 2);
        let prev = await page.evaluate(keyOf);
        for (let i = 0; i < 12; i++) {
          const m = await page.evaluate(measure); m.i = i; m.label = 'm3'; all.push(m);
          const hasTile = await page.evaluate(() => !!document.querySelector('#item-host .tile'));
          const a = await answer(page, 'none'); if (a.err) break;
          await sleep(300);
          const tileNow = await page.evaluate(() => !!document.querySelector('#item-host .tile'));
          if (tileNow) { const mb = await page.evaluate(measure); mb.i = i; mb.label = 'm3-build'; all.push(mb); break; }
          const nx = await toNext(page, false, prev); if (nx !== 'item') break;
          prev = await page.evaluate(keyOf);
        }
        await page.evaluate(() => scrollTo(0, 0));
        await page.keyboard.press('Escape'); await sleep(300);
        continue;
      }
      const rows = await runMode(page, mi, 4, 'm' + (mi + 1));
      all.push(...rows);
      await page.evaluate(() => scrollTo(0, 0));
      await page.keyboard.press('Escape'); await sleep(300);
      const onStart = await page.evaluate(() => !document.getElementById('start-screen').classList.contains('hidden'));
      if (!onStart) { await page.evaluate(() => document.getElementById('btn-back').click()); await sleep(300); }
    }
    const j = judge(all);
    const hidden = j.filter(r => !r.ok);
    const notFirst = j.filter(r => !r.activeIsFirst);
    rec(`item2 ${VIEWPORTS[vp].width}px: timeline top >= sticky bar bottom after focus, ${j.length} item starts over 9 modes (+build)`, hidden.length === 0 && j.length >= 25, { n: j.length, hidden: hidden.slice(0, 5), barVars: [...new Set(j.map(r => r.barVar + '/' + r.barBottom + '/' + r.barPos))] });
    rec(`item2 ${VIEWPORTS[vp].width}px: focus lands on first answer control for every item start`, notFirst.length === 0, notFirst.slice(0, 4));
    const offFold = j.filter(r => r.activeBottom > r.innerH || r.activeTop < r.barBottom);
    note(`item2 ${VIEWPORTS[vp].width}px: first control outside visible area (info)`, { count: offFold.length, of: j.length, sample: offFold.slice(0, 4).map(r => ({ l: r.label, top: r.activeTop, bottom: r.activeBottom, innerH: r.innerH, barBottom: r.barBottom })) });
    note(`item2 ${VIEWPORTS[vp].width}px sample rows`, j.slice(0, 3).concat(j.filter(r => r.label === 'm3-build')));
    rec(`item2 ${VIEWPORTS[vp].width}px zero console issues`, issues.length === 0, issues);
    await page.close();
  }
  // NEGATIVE CONTROL: emulate bare .focus() (no preventScroll, no pre-scroll) at 360
  {
    const init = () => { const of = HTMLElement.prototype.focus; HTMLElement.prototype.focus = function () { return of.call(this); }; window.scrollTo = function () {}; };
    const { page } = await bootFresh('small', { init });
    const all = [];
    for (const mi of [0, 5, 3]) {
      all.push(...await runMode(page, mi, 4, 'ctl-m' + (mi + 1)));
      await page.evaluate(() => Element.prototype.scrollIntoView); // no-op
      await page.keyboard.press('Escape'); await sleep(300);
      const onStart = await page.evaluate(() => !document.getElementById('start-screen').classList.contains('hidden'));
      if (!onStart) { await page.evaluate(() => document.getElementById('btn-back').click()); await sleep(300); }
    }
    const j = judge(all);
    const hidden = j.filter(r => !r.ok);
    note('item2 NEGATIVE CONTROL (bare focus(), no pre-scroll) at 360', { n: j.length, timelineHiddenUnderBar: hidden.length, sample: hidden.slice(0, 3).map(r => ({ l: r.label, tlTop: r.tlTop, barBottom: r.barBottom, scrollY: r.scrollY })) });
    await page.close();
  }
  // screenshot of one item start at 360 with the fix
  {
    const { page } = await bootFresh('small');
    await startMode(page, 0);
    note('item2 shot 360 item start', await VPSHOT(page, 'item2-itemstart-360'));
    await page.close();
  }
}

// ============================================================ ITEM 3
if (want('item3')) {
  console.log('\n=== ITEM 3: mode 6 numbered blanks ===');
  // data scan
  const { page: p0 } = await bootFresh('mobile');
  const scan = await p0.evaluate(() => {
    const out = {};
    for (const [k, arr] of Object.entries(window.TIDS_DATA)) {
      const c = {};
      arr.forEach(it => { const n = (String(it.sentence).match(/_{2,}/g) || []).length; c[n] = (c[n] || 0) + 1; });
      out[k] = c;
    }
    return out;
  });
  note('blank-count distribution per data key {blanks: items}', scan);
  await p0.close();
  for (const vp of ['small', 'mobile']) {
    const { page, issues } = await bootFresh(vp);
    await startMode(page, 5);
    let found = false;
    for (let g = 0; g < 80 && !found; g++) {
      if ((await page.evaluate(blankInfo)).length >= 2) { found = true; break; }
      const pk = await page.evaluate(keyOf); await answer(page, 'none');
      const nx = await toNext(page, false, pk);
      if (nx === 'summary') { await page.evaluate(() => { [...document.querySelectorAll('#summary-host .btn')].find(b => /Til start/.test(b.textContent)).click(); }); await sleep(250); await startMode(page, 5); }
    }
    note(`item3 ${vp}: found 2-blank item`, found);
    const k = await page.evaluate(keyOf);
    const bi = await page.evaluate(blankInfo);
    const item = await page.evaluate(lookupFn);
    rec(`item3 ${VIEWPORTS[vp].width}px: mode 6 item has ${item?.slots?.length} slots and ${bi.length} blanks`, bi.length === (item?.slots?.length || -1) && bi.length >= 2, { sentence: item?.sentence, blanks: bi.length });
    rec(`item3 ${VIEWPORTS[vp].width}px: blanks carry data-n 1..N and distinct aria-label "tomt felt N af M"`, bi.every((b, i) => b.dataN === String(i + 1) && b.aria === `tomt felt ${i + 1} af ${bi.length}`) && new Set(bi.map(b => b.aria)).size === bi.length, bi.map(b => [b.dataN, b.aria]));
    rec(`item3 ${VIEWPORTS[vp].width}px: ::before renders number circle (content=N, inline-flex, navy bg, >=1em)`, bi.every((b, i) => b.beforeContent === `"${i + 1}"` && b.beforeDisplay === 'inline-flex' && b.beforeBg !== 'rgba(0, 0, 0, 0)' && parseFloat(b.beforeW) > 8), bi.map(b => ({ c: b.beforeContent, d: b.beforeDisplay, bg: b.beforeBg, fg: b.beforeColor, w: b.beforeW, h: b.beforeH, fs: b.beforeFont })));
    const ctr = await page.evaluate(() => { const lum = c => { const [r, g, b] = c.match(/[\d.]+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const b = document.querySelector('#item-host .blank'); const s = getComputedStyle(b, '::before'); const [a, c] = [lum(s.color), lum(s.backgroundColor)].sort((x, y) => y - x); return +((a + 0.05) / (c + 0.05)).toFixed(2); });
    rec(`item3 ${VIEWPORTS[vp].width}px: number-circle contrast >= 4.5`, ctr >= 4.5, ctr);
    note(`item3 shot ${vp} initial`, await ELSHOT(page, '#item-host .target', `item3-mode6-initial-${VIEWPORTS[vp].width}`));
    // answer slot 1 correctly, look at blank state
    const opts = await page.evaluate(optsFn);
    const acc = item.slots[0].accepted_answers.map(norm);
    await page.evaluate(i => document.querySelectorAll('#item-host .options .opt')[i].click(), opts.findIndex(v => acc.includes(norm(v))));
    await sleep(120);
    const mid = await page.evaluate(blankInfo);
    note(`item3 ${vp}: after slot-1 correct`, mid.map(b => ({ cls: b.cls, text: b.text, dataN: b.dataN, aria: b.aria })));
    rec(`item3 ${VIEWPORTS[vp].width}px: after slot 1 filled, blank 2 keeps number+label "tomt felt 2 af 2"; blank 1 shows its result marker (info: number replaced by check mark)`, mid[1].aria === `tomt felt 2 af ${bi.length}` && mid[1].beforeContent === "\"2\"" && mid[0].dataN === "1", mid.map(b => [b.dataN, b.aria, b.beforeContent]));
    note(`item3 shot ${vp} mid`, await ELSHOT(page, '#item-host .target', `item3-mode6-slot1done-${VIEWPORTS[vp].width}`));
    note(`item3 shot ${vp} viewport`, await VPSHOT(page, `item3-mode6-${VIEWPORTS[vp].width}`));
    rec(`item3 ${VIEWPORTS[vp].width}px: no h-overflow on mode-6 item`, !(await hasHorizontalOverflow(page)));
    rec(`item3 ${VIEWPORTS[vp].width}px: zero console issues`, issues.length === 0, issues);
    await page.close();
  }
  // other modes: single blank must NOT carry data-n
  {
    const { page } = await bootFresh('mobile');
    const bad = [];
    for (const mi of [0, 1, 3, 4, 6, 7, 8]) {
      await startMode(page, mi);
      const bi = await page.evaluate(blankInfo);
      if (bi.length !== 1 || bi[0].dataN !== null || bi[0].beforeContent !== 'none' && bi[0].beforeContent !== 'normal') bad.push({ mi, bi: bi.map(b => [b.dataN, b.aria, b.beforeContent]) });
      await page.evaluate(() => scrollTo(0, 0)); await page.keyboard.press('Escape'); await sleep(250);
      const onStart = await page.evaluate(() => !document.getElementById('start-screen').classList.contains('hidden'));
      if (!onStart) { await page.evaluate(() => document.getElementById('btn-back').click()); await sleep(250); }
    }
    rec('item3: single-blank modes (1,2,4,5,7,8,9) have no data-n / no circle', bad.length === 0, bad);
    await page.close();
  }
}

// ============================================================ ITEM 4
if (want('item4')) {
  console.log('\n=== ITEM 4: .tl-caption font-size ===');
  for (const vp of ['small', 'mobile', 'desktop']) {
    for (const scheme of ['light', 'dark']) {
      if (scheme === 'dark' && vp !== 'small') continue;
      const { page, issues } = await bootFresh(vp, { colorScheme: scheme });
      if (scheme === 'dark') { await page.evaluate(() => { if (document.documentElement.getAttribute('data-theme') !== 'dark') document.getElementById('btn-dark').click(); }); }
      await startMode(page, 1);
      // find an item whose caption is non-empty (after answering the caption is filled)
      const a = await answer(page, 'first'); await sleep(200);
      const c = await page.evaluate(() => {
        const e = document.querySelector('#item-host .tl-caption'); if (!e) return null;
        const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
        const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return { text: e.textContent, fontPx: parseFloat(cs.fontSize), root, rem: +(parseFloat(cs.fontSize) / root).toFixed(3), minH: cs.minHeight, h: Math.round(r.height), w: Math.round(r.width), color: cs.color, scrollW: e.scrollWidth, clientW: e.clientWidth };
      });
      rec(`item4 ${VIEWPORTS[vp].width}px ${scheme}: caption computed font-size >= 0.95rem (was 0.85rem), text non-empty, not clipped`, c && c.rem >= 0.95 && c.text.trim().length > 0 && c.scrollW <= c.clientW + 1, c);
      const contr = await lowContrast(page);
      rec(`item4 ${VIEWPORTS[vp].width}px ${scheme}: no contrast failures on play screen (incl. caption)`, contr.length === 0, contr);
      await page.evaluate(() => document.querySelector('#item-host .tl').scrollIntoView({ block: 'center' }));
      note('item4 shot', await ELSHOT(page, '#item-host .tl', `item4-timeline-caption-${VIEWPORTS[vp].width}-${scheme}`));
      rec(`item4 ${VIEWPORTS[vp].width}px ${scheme}: zero console issues`, issues.length === 0, issues);
      await page.close();
    }
  }
}

// ============================================================ ITEM 5
if (want('item5')) {
  console.log('\n=== ITEM 5: tidsstjerne sprite, distinct from adverbs "ur" ===');
  const { page, issues } = await bootFresh('mobile');
  const sp = await page.evaluate(() => [...document.querySelectorAll('[data-sd-sprite]')].map(e => ({ s: e.getAttribute('data-sd-sprite'), sc: e.getAttribute('data-scale'), inBrand: !!e.closest('.brand'), inH1: !!e.closest('h1'), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height), svg: e.querySelectorAll('svg').length, rects: e.querySelectorAll('rect,path').length, hash: e.innerHTML.length + ':' + [...e.innerHTML].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7) })));
  note('tidsmaskinen sprites', sp);
  rec('item5: tids header brand + h1 both use tidsstjerne and render an svg', sp.length >= 2 && sp.every(x => x.s === 'tidsstjerne' && x.svg >= 1 && x.w > 20), sp);
  rec('item5: no data-sd-sprite="ur" left in tidsmaskinen', !sp.some(x => x.s === 'ur'), sp.map(x => x.s));
  await page.evaluate(() => scrollTo(0, 0));
  note('item5 shot header', await VPSHOT(page, 'item5-tids-start-390'));
  const h1 = await page.$('h1.title');
  await h1.screenshot({ path: path.join(SHOTDIR, 'ux-item5-tids-h1.png') });
  const brand = await page.$('.brand'); if (brand) await brand.screenshot({ path: path.join(SHOTDIR, 'ux-item5-tids-brand.png') });
  const tidsHash = sp.find(x => x.inH1)?.hash;
  rec('item5: tids sprite svg content for h1 (scale 5) rendered', !!tidsHash, tidsHash);
  await page.close();
  // adverbs page
  const { page: pa, issues: ia } = await bootFresh('mobile', { file: ADV });
  const sa = await pa.evaluate(() => [...document.querySelectorAll('[data-sd-sprite]')].map(e => ({ s: e.getAttribute('data-sd-sprite'), sc: e.getAttribute('data-scale'), w: Math.round(e.getBoundingClientRect().width), svg: e.querySelectorAll('svg').length, html: e.innerHTML })));
  note('adverbs sprites', sa.map(x => ({ s: x.s, sc: x.sc, w: x.w, svg: x.svg })));
  const h1a = await pa.$('h1'); await h1a.screenshot({ path: path.join(SHOTDIR, 'ux-item5-adverbs-h1.png') });
  await pa.close();
  // sprite definitions differ
  const defs = await (async () => { const src = fs.readFileSync(path.join(ROOT, 'shared', 'sjovt.js'), 'utf8'); const grab = n => { const m = src.match(new RegExp('\\n\\s+' + n + ': \\[([\\s\\S]*?)\\]'));  return m ? m[1] : null; }; return { ur: grab('ur'), star: grab('tidsstjerne') }; })();
  rec('item5: sprite pixel maps for "ur" and "tidsstjerne" both exist and differ', !!defs.ur && !!defs.star && defs.ur !== defs.star, { urLen: defs.ur?.length, starLen: defs.star?.length });
  // home menu cards
  const { page: ph, issues: ih } = await bootFresh('desktop', { file: HOME });
  const cards = await ph.evaluate(() => [...document.querySelectorAll('.sd-card, .card')].filter(c => /Tidsmaskinen|Adverbier og bindeord/.test(c.textContent)).map(c => ({ t: c.querySelector('h3')?.textContent, id: c.getAttribute('href'), has: c.innerHTML.length })));
  note('home cards', cards);
  const handles = await ph.$$('a.sd-card');
  let shotN = 0;
  for (const h of handles) { const href = await h.evaluate(e => e.getAttribute('href')); if (/tidsmaskinen|adverbs/.test(href)) { await h.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await h.screenshot({ path: path.join(SHOTDIR, 'ux-item5-home-card-' + (/tids/.test(href) ? 'tids' : 'adverbs') + '.png') }); shotN++; } }
  note('home card shots', shotN);
  note('home console issues', ih);
  await ph.close();
  rec('item5: zero console issues (tids, adverbs)', issues.length === 0 && ia.length === 0, { issues, ia });
}

// ============================================================ AUTO-ADVANCE (in-page timing, no polling latency)
if (want('advance')) {
  console.log('\n=== AUTO-ADVANCE precision (click -> next item rendered, measured in-page) ===');
  const { page, issues } = await bootFresh('mobile');
  await page.evaluate(() => {
    window.__adv = [];
    const host = document.getElementById('item-host');
    window.__last = null;
    document.addEventListener('click', e => { if (e.target.closest('#item-host .opt')) window.__last = performance.now(); }, true);
    new MutationObserver(() => {
      const pc = document.getElementById('progress-count').textContent;
      if (window.__pc !== undefined && pc !== window.__pc && window.__last) { window.__adv.push(Math.round(performance.now() - window.__last)); window.__last = null; }
      window.__pc = pc;
    }).observe(document.getElementById('progress-count'), { childList: true, characterData: true, subtree: true });
    window.__pc = document.getElementById('progress-count').textContent;
  });
  const modeLabels = [];
  for (const mi of [0, 1, 3, 4, 5, 6, 7, 8]) {
    await startMode(page, mi);
    for (let i = 0; i < 6; i++) {
      const pk = await page.evaluate(keyOf);
      const a = await answer(page, 'none'); if (a.err) break;
      // multi-slot: last click sets __last; wait for advance
      let nx = await toNext(page, false, pk);
      if (nx !== 'item') break;
    }
    modeLabels.push(mi);
    await page.evaluate(() => scrollTo(0, 0));
    await page.keyboard.press('Escape'); await sleep(300);
    const onStart = await page.evaluate(() => !document.getElementById('start-screen').classList.contains('hidden'));
    if (!onStart) { await page.evaluate(() => document.getElementById('btn-back').click()); await sleep(300); }
  }
  const adv = await page.evaluate(() => window.__adv);
  rec('advance: in-page click->next-item 700-1000 ms (n=' + adv.length + ')', adv.length >= 30 && adv.every(t => t >= 700 && t <= 1000), { n: adv.length, min: Math.min(...adv), max: Math.max(...adv), over: adv.filter(t => t > 1000) });
  rec('advance: zero console issues', issues.length === 0, issues);
  await page.close();
}

// ============================================================ BASELINE
if (want('base')) {
  console.log('\n=== BASELINE: keyboard-only round, layout/tap targets on every screen, reduced motion, dark ===');
  // keyboard-only play-through at 360
  {
    const { page, issues } = await bootFresh('small');
    let tabs = 0, onPlay = false;
    for (; tabs < 40; tabs++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement.id === 'btn-play')) { onPlay = true; break; } }
    rec('base kbd: Tab reaches Spil', onPlay, { tabs });
    await page.keyboard.press('Enter'); await sleep(400);
    rec('base kbd: Enter on Spil starts round (play screen visible)', await page.evaluate(() => !document.getElementById('play-screen').classList.contains('hidden')));
    const log = [];
    let summary = false;
    for (let i = 0; i < 14 && !summary; i++) {
      const pk = await page.evaluate(keyOf);
      const focusOnFirst = await page.evaluate(() => document.activeElement === document.querySelector('#item-host .options .opt'));
      await page.keyboard.press(String(1 + (i % 3 === 1 ? 1 : 0)));
      await sleep(250);
      const slip = await page.evaluate(() => { const s = document.querySelector('#item-host .slip'); return s ? { active: document.activeElement.textContent.trim(), text: s.innerText.length } : null; });
      log.push({ i, focusOnFirst, slip: slip ? slip.active : null });
      if (slip) { await page.keyboard.press('Enter'); }
      for (let t = 0; t < 30; t++) { await sleep(100); const st = await page.evaluate(() => ({ s: !document.getElementById('summary-screen').classList.contains('hidden'), k: (document.getElementById('progress-count') || {}).textContent + '|' + ((document.querySelector('#item-host .evidence') || {}).textContent || '') })); if (st.s) { summary = true; break; } if (st.k !== pk) break; }
    }
    note('base kbd log', log);
    rec('base kbd: number keys answer, Enter continues after wrong, round reaches summary', summary, log.length);
    rec('base kbd: focus on first option at each item start', log.every(l => l.focusOnFirst), log.filter(l => !l.focusOnFirst));
    rec('base kbd: after wrong answer focus is on Videre', log.filter(l => l.slip).every(l => /Videre/i.test(l.slip)), log.filter(l => l.slip));
    if (summary) {
      const sum = await page.evaluate(() => { const h = document.getElementById('summary-host'); return { text: h.innerText.slice(0, 500), btns: [...h.querySelectorAll('button, a')].map(b => b.textContent.trim() + (b.className ? '|' + b.className : '')), weak: h.querySelectorAll('.weak li, .weak-item, li').length }; });
      note('base summary', sum);
      await VPSHOT(page, 'base-summary-360');
      rec('base summary: no h-overflow at 360', !(await hasHorizontalOverflow(page)));
      rec('base summary: tap targets >=44 at 360', (await smallTapTargets(page)).length === 0, await smallTapTargets(page));
      const ring = await focusRingProblems(page, 12);
      rec('base summary: keyboard focus ring visible', ring.length === 0, ring);
      const oneRestart = sum.btns.filter(b => /Spil igen/.test(b)).length;
      rec('base summary: exactly one "Spil igen"', oneRestart === 1, sum.btns);
      // keyboard: Spil igen then Escape -> start
      await page.evaluate(() => { [...document.querySelectorAll('#summary-host button')].find(b => /Spil igen/.test(b.textContent)).focus(); });
      await page.keyboard.press('Enter'); await sleep(400);
      rec('base kbd: Spil igen via Enter restarts a round', await page.evaluate(() => !document.getElementById('play-screen').classList.contains('hidden')));
      await page.keyboard.press('Escape'); await sleep(300);
      rec('base kbd: Escape returns to start (menu)', await page.evaluate(() => !document.getElementById('start-screen').classList.contains('hidden')));
    }
    rec('base kbd: zero console issues', issues.length === 0, issues);
    await page.close();
  }
  // layout on wrong-slip state, all viewports
  for (const vp of ['small', 'mobile', 'tablet', 'desktop']) {
    const { page, issues } = await bootFresh(vp);
    await startMode(page, 0);
    const a = await answer(page, 'first'); await sleep(250);
    const ov = await hasHorizontalOverflow(page); const sm = await smallTapTargets(page); const un = await unlabelledButtons(page); const lc = await lowContrast(page);
    rec(`base ${VIEWPORTS[vp].width}px wrong-slip state: no h-overflow, no <44px targets, labelled buttons, contrast OK`, !ov && sm.length === 0 && un.length === 0 && lc.length === 0, { ov, sm, un, lc });
    await page.close();
  }
  // mode 6 layout / tap targets at 360 mid-item
  {
    const { page } = await bootFresh('small');
    await startMode(page, 5);
    const sm = await smallTapTargets(page);
    rec('base 360 mode-6 play: tap targets >=44', sm.length === 0, sm);
    await page.close();
  }
  // reduced motion: no animations after answers, still playable
  {
    const { page, issues } = await bootFresh('mobile', { reducedMotion: true });
    await startMode(page, 0);
    await answer(page, 'none'); await sleep(120);
    const anim1 = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return (c.animationName !== 'none' && parseFloat(c.animationDuration) > 0) ; }).map(e => e.tagName + '.' + e.className + ':' + getComputedStyle(e).animationName).slice(0, 8));
    const pressCls = await page.evaluate(() => !!document.querySelector('.press'));
    await sleep(1000);
    const pk = await page.evaluate(keyOf);
    await answer(page, 'first'); await sleep(250);
    const anim2 = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return (c.animationName !== 'none' && parseFloat(c.animationDuration) > 0); }).map(e => e.tagName + '.' + e.className + ':' + getComputedStyle(e).animationName).slice(0, 8));
    const slipOk = await page.evaluate(() => !!document.querySelector('#item-host .slip'));
    rec('base reduced-motion: no running CSS animations after correct/wrong, no .press class, slip still shown', anim1.length === 0 && anim2.length === 0 && !pressCls && slipOk, { anim1, anim2, pressCls, slipOk });
    rec('base reduced-motion: zero console issues', issues.length === 0, issues);
    await page.close();
  }
  // dark via prefers-color-scheme, full play screen + slip contrast
  {
    const { page, issues } = await bootFresh('small', { colorScheme: 'dark' });
    const startLc = await lowContrast(page);
    await startMode(page, 0);
    await answer(page, 'first'); await sleep(250);
    const lc = await lowContrast(page);
    rec('base dark (prefers-color-scheme): start + wrong-slip contrast >= 4.5', startLc.length === 0 && lc.length === 0, { startLc, lc });
    await VPSHOT(page, 'base-dark-wrong-360');
    rec('base dark: zero console issues', issues.length === 0, issues);
    await page.close();
  }
}

await browser.close();
const fails = results.filter(r => !r.ok);
console.log(`\nSUMMARY: ${results.length - fails.length}/${results.length} pass; fails: ${fails.map(f => f.name).join(' | ') || 'none'}`);
process.exit(fails.length ? 1 : 0);
