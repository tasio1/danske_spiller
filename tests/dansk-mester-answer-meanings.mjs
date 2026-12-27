// Dansk Mester support-language meanings in a real headless Chrome.
// Usage: node tests/dansk-mester-answer-meanings.mjs [siteRoot=dist]
// Page globals (G, optionKey, …) are the game's lexical state; the game exposes no test hooks.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import fs from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import puppeteer from 'puppeteer-core';
import { EDGES } from './dansk-mester-glosses-static.mjs';

const root = resolve(process.argv[2] || 'dist');
const DM_PATH = '/danske-phraser/dansk-mester.html';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const LOCALES = ['da', 'en', 'uk', 'pl'], WIDTHS = [360, 390, 1440], THEMES = ['light', 'dark'];
const mime = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8', '.css': 'text/css;charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
// path suffix -> function(source) returning a changed source, or null for 404
let overrides = {};
const server = createServer(async (req, res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep)) throw Error('path');
    let body = await fs.readFile(file);
    const key = Object.keys(overrides).find(k => pathname.endsWith(k));
    if (key) {
      if (!overrides[key]) throw Error('missing');
      body = overrides[key](body.toString('utf8'));
    }
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });

// ---- in-page helpers
const HELPERS = () => {
  window.__spoken = [];
  if (window.speechSynthesis) { speechSynthesis.speak = u => window.__spoken.push([u.lang, u.text]); speechSynthesis.cancel = () => {}; }
  window.__item = key => allItems(key.split('|')[0]).find(x => keyOf(x) === key);
  // Force only the direction draw; every later draw is the real RNG.
  window.__start = (path, das, mode, dir) => {
    const pool = das.map(da => allItems(path).find(x => x.it.da === da));
    const real = Math.random; let first = true;
    if (dir) Math.random = () => { if (first) { first = false; return dir === 'da2en' ? 0.25 : 0.75; } return real(); };
    try { go('quiz', { cfg: { mode, pool, title: 'Dagligdagen', path, ci: 0, ret: { name: 'modes', path, ci: 0 } } }); }
    finally { Math.random = real; }
  };
  window.__support = (key, code) => code === 'uk' || code === 'pl' ? DanskMesterGlosses.glosses[key][code] : __item(key).it.en;
  window.__state = () => ({
    idx: G.idx, total: G.total, correct: G.correct, key: G._key, answer: G._answer, ask: G._ask, answered: G._answered,
    cells: [...document.querySelectorAll('#opts .opt, .match-cell')].map(b => [optionKey.get(b), b.className, b.disabled]),
    store: localStorage.getItem(SKEY)
  });
  window.__button = () => [...document.querySelectorAll('#opts .opt')].find(b => optionKey.get(b) === G._key);
};

async function withPage(options, fn) {
  const { width = 390, theme = 'light', locale = 'uk', init } = options;
  const context = await browser.createBrowserContext();
  try {
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.setViewport({ width, height: 900, isMobile: width < 500, hasTouch: width < 500 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
    if (init) await page.evaluateOnNewDocument(init);
    await page.evaluateOnNewDocument(HELPERS);
    await page.goto(origin + DM_PATH, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => !document.querySelector('.sd-pre:not(.is-out)'));
    await setLocale(page, locale);
    await fn(page);
    assert.deepEqual(errors, [], 'browser errors');
  } finally { await context.close(); }
}
const setLocale = (page, code) => page.evaluate(c => { Sjovt.locale.set(c); }, code);
const state = page => page.evaluate(() => __state());
const text = (page, s) => page.$eval(s, e => [e.textContent, e.lang]);

/** Checks the visible multiple-choice question against identities for one support language. */
async function assertQuestion(page, code) {
  const r = await page.evaluate(code => {
    const forward = G._ask === 'da2en', support = code === 'uk' || code === 'pl' ? code : 'en';
    const prompt = document.querySelector('#promptWord'), tag = document.querySelector('.dir-tag');
    const label = support === 'en' ? DM.text(forward ? 'Dansk → engelsk' : 'Engelsk → dansk') : DanskMesterGlosses.ui[support][forward ? 'forward' : 'reverse'];
    return {
      actual: { prompt: [prompt.textContent, prompt.lang], tag: tag.textContent, options: [...document.querySelectorAll('#opts .opt')].map(b => [b.textContent, b.lang]) },
      expected: {
        prompt: forward ? [G._q.it.da, 'da'] : [__support(G._key, support), support], tag: label,
        options: [...document.querySelectorAll('#opts .opt')].map(b => forward ? [__support(optionKey.get(b), support), support] : [__item(optionKey.get(b)).it.da, 'da'])
      }
    };
  }, code);
  assert.deepEqual(r.actual, r.expected, 'question in ' + code);
}

/** No identity attribute may exist on answer controls. */
async function assertNoLeak(page) {
  const bad = await page.evaluate(() => {
    const allowed = ['class', 'lang', 'data-dms', 'data-side', 'onclick', 'type', 'style'];
    const out = [...document.querySelectorAll('#opts .opt, .match-cell')].flatMap(b => [...b.attributes].filter(a => !allowed.includes(a.name)).map(a => a.name));
    for (const node of document.querySelectorAll('#gamewrap *')) for (const a of node.attributes) if (/(verbs|phrases)\|/.test(a.value)) out.push(a.name + '=' + a.value);
    return out;
  });
  assert.deepEqual(bad, [], 'answer identity in DOM');
}

const screenshotCase = async page => {
  const others = ['tage af sted', 'stå op', 'gå ud', 'komme ind'];
  for (const dir of ['da2en', 'en2da']) {
    await setLocale(page, 'uk');
    await page.evaluate((das, dir) => __start('verbs', das, 'mc', dir), others, dir);
    await assertQuestion(page, 'uk');
    await assertNoLeak(page);
    if (dir === 'da2en') {
      assert.ok((await page.$$eval('#opts .opt', b => b.map(e => e.textContent))).includes('вирушати в дорогу'));
      assert.deepEqual(await text(page, '.dir-tag'), ['Данська → українська', 'uk']);
    } else {
      assert.deepEqual(await text(page, '#promptWord'), ['вирушати в дорогу', 'uk']);
      assert.deepEqual(await text(page, '.dir-tag'), ['Українська → данська', 'uk']);
      assert.equal(await page.$('.prompt .dc-tts-button'), null, 'no spoken answer before answering');
    }
    const before = await state(page);
    await page.evaluate(() => { document.querySelector('#opts .opt:nth-child(2)').focus(); window.__nodes = [...document.querySelectorAll('#gamewrap *')]; });
    for (const code of ['en', 'pl', 'da', 'uk']) {
      await setLocale(page, code);
      await assertQuestion(page, code);
      assert.deepEqual(await state(page), before, 'identity, order, score and storage after ' + code);
      assert.ok(await page.evaluate(() => __nodes.every(n => n.isConnected) && document.activeElement === document.querySelector('#opts .opt:nth-child(2)')), 'no re-render, focus kept');
    }
    if (dir === 'da2en') {
      await setLocale(page, 'en');
      assert.equal(await page.evaluate(() => __button().textContent), 'leave');
      await setLocale(page, 'uk');
    }
    await page.evaluate(() => __button().click());
    assert.deepEqual([(await state(page)).total, (await state(page)).correct], [1, 1], 'graded by identity');
  }
};

/** Original algorithm with the first three compatible candidates: same calls, order and target position. */
const rngTrace = async (page, codes, ids) => {
  const failures = await page.evaluate((codes, ids, edges) => {
    const clash = (a, b) => edges.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    const rng = (seed, dir) => { let s = seed, n = 0; const f = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return n++ ? s / 4294967296 : dir; }; f.calls = () => n; return f; };
    const real = Math.random, failures = [];
    const all = allItems('verbs').concat(allItems('phrases'));
    const pool = ids ? all.filter(x => ids.includes(keyOf(x))) : all;
    try {
      for (const code of codes) {
        Sjovt.locale.set(code);
        go('quiz', { cfg: { mode: 'mc', pool, title: 'Blandet repetition', isMixed: true, ret: { name: 'home' } } });
        pool.forEach((q, idx) => [0.25, 0.75].forEach((dir, d) => {
          const seed = idx * 2 + d + 7;
          let f = rng(seed, dir); Math.random = f;
          G.idx = idx; nextQuestion();
          const calls = f.calls(), shown = [...document.querySelectorAll('#opts .opt')];
          const keys = shown.map(b => optionKey.get(b));
          f = rng(seed, dir); Math.random = f; Math.random();
          const others = allItems(q.path).filter(x => x.it.da !== q.it.da && x.it.en !== q.it.en);
          const taken = [keyOf(q)];
          for (const x of shuffle(others)) if (taken.length < 4 && !taken.some(k => clash(k, keyOf(x)))) taken.push(keyOf(x));
          const expected = shuffle(taken);
          const support = code === 'uk' || code === 'pl' ? code : 'en';
          const labels = shown.map(b => b.textContent);
          const right = shown.map(b => dir < 0.5 ? __support(optionKey.get(b), support) : __item(optionKey.get(b)).it.da);
          const where = code + ' ' + keyOf(q) + ' ' + dir;
          if (calls !== f.calls()) failures.push('RNG calls ' + where);
          if (keys.join() !== expected.join()) failures.push('order ' + where);
          if (new Set(labels).size !== 4 || labels.join('~') !== right.join('~')) failures.push('labels ' + where);
          if (keys.some((a, i) => keys.slice(i + 1).some(b => clash(a, b)))) failures.push('conflict ' + where);
          if (shown.some(b => b.lang !== (dir < 0.5 ? support : 'da'))) failures.push('lang ' + where);
        }));
      }
    } finally { Math.random = real; }
    return failures.slice(0, 5);
  }, codes, ids, EDGES);
  assert.deepEqual(failures, []);
};

const feedback = async page => {
  const das = ['tage af sted', 'stå op', 'gå ud', 'komme ind'];
  for (const dir of ['da2en', 'en2da']) {
    await setLocale(page, 'uk');
    await page.evaluate((das, dir) => __start('verbs', das, 'mc', dir), das, dir);
    await page.evaluate(() => [...document.querySelectorAll('#opts .opt')].find(b => optionKey.get(b) !== G._key).click());
    const before = await state(page);
    assert.equal(before.correct, 0);
    await page.evaluate(() => { window.__nodes = [...document.querySelectorAll('#gamewrap *')].filter(n => !n.closest('[data-dm-loc]')); });
    for (const code of ['pl', 'en', 'uk']) {
      await setLocale(page, code);
      const expected = dir === 'da2en' ? [await page.evaluate(c => __support(G._key, c), code), code] : ['tage af sted', 'da'];
      assert.deepEqual(await text(page, '#fb strong'), expected);
      assert.equal(await page.$eval('#fb [data-dm-note]', e => e.lang), code, 'note unchanged in role');
      assert.deepEqual(await state(page), before);
      assert.ok(await page.evaluate(() => __nodes.every(n => n.isConnected) && document.activeElement.id === 'btn-continue-q'));
    }
  }
  // timed: locale switch keeps the running timer; timeout marks the identity, not a label
  await page.evaluate(das => __start('verbs', das, 'timed', 'da2en'), das);
  const timer = await page.evaluate(() => [G.timer, G._time]);
  await setLocale(page, 'pl');
  assert.equal(await page.evaluate(() => G.timer), timer[0]);
  assert.ok(await page.evaluate(t => G._time <= t && G._time > 0, timer[1]));
  await page.evaluate(() => { G._time = 1; });
  await page.waitForFunction(() => G._answered);
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('#opts .opt.correct')].every(b => optionKey.get(b) === G._key) && document.querySelectorAll('#opts .opt.correct').length), 1);
};

const flash = async page => {
  await setLocale(page, 'uk');
  await page.evaluate(() => __start('verbs', ['tage af sted', 'stå op'], 'flash'));
  await page.focus('#flash'); await page.keyboard.press('Enter');
  const before = await state(page);
  await page.evaluate(() => { window.__nodes = [document.querySelector('#flash'), document.querySelector('.face.back .ftext')]; });
  for (const [code, label] of [['uk', 'Українська'], ['pl', 'Polski'], ['en', 'English'], ['da', 'Engelsk'], ['uk', 'Українська']]) {
    await setLocale(page, code);
    const support = code === 'da' ? 'en' : code;
    assert.deepEqual(await text(page, '.face.front .ftext'), ['tage af sted', 'da']);
    assert.deepEqual(await text(page, '.face.back .ftext'), [await page.evaluate(c => __support('verbs|tage af sted', c), support), support]);
    assert.equal((await text(page, '.face.back .lbl'))[0], label);
    assert.ok(await page.evaluate(() => __nodes.every(n => n.isConnected) && document.querySelector('#flash').classList.contains('flipped') && document.activeElement.id === 'flash'));
    assert.deepEqual(await state(page), before);
  }
  // finish, then replay: meanings stay in the current language
  await page.click('#flashbtns button:last-child');
  await page.click('#flashbtns button:last-child');
  await page.click('#finishBtnRow button:first-child');
  assert.equal(await page.evaluate(() => document.querySelector('.face.back .ftext').textContent === __support(keyOf(G._q), 'uk')), true);
};

/** Starts Match pairs for a real category and level; plays every round to the end. */
async function playMatch(page, pool) {
  const [path, ci, level] = pool;
  const ids = await page.evaluate((path, ci, level) => {
    P = blankProgress(); save(); setCefrFilter(level); launchMode(path, ci, 'match');
    return G.cfg.pool.map(keyOf).sort();
  }, path, ci, level);
  const seen = [], sizes = [];
  for (;;) {
    const round = await page.$$eval('#matchLeft .match-cell', c => c.map(e => optionKey.get(e)));
    sizes.push(round.length); seen.push(...round);
    await assertNoLeak(page);
    const right = await page.$$eval('.match-cell[data-side="en"]', c => c.map(e => [e.textContent, e.lang, optionKey.get(e)]));
    for (const [value, lang, key] of right) assert.deepEqual([value, lang], [await page.evaluate(k => __support(k, 'uk'), key), 'uk']);
    assert.ok(await page.evaluate(keys => keys.every((a, i) => keys.slice(i + 1).every(b => !confusable(a, b))), round), 'conflicting round');
    const roundNo = await page.evaluate(() => G.round);
    for (const key of round) await page.evaluate(key => {
      const cells = [...document.querySelectorAll('.match-cell')].filter(c => optionKey.get(c) === key);
      cells.forEach(c => c.click());
    }, key);
    await page.waitForFunction(n => document.querySelector('.result') || (G.round > n && !document.querySelector('.match-cell.gone')), { timeout: 5000 }, roundNo);
    if (await page.$('.result')) break;
  }
  assert.deepEqual(seen.sort(), ids, 'every item exactly once');
  const record = await page.evaluate(() => ({ idx: G.idx, items: Object.keys(P.items).filter(k => P.items[k].seen).sort().map(k => [k, P.items[k].seen, P.items[k].correct]) }));
  assert.deepEqual(record, { idx: ids.length, items: ids.map(k => [k, 1, 1]) });
  // which batch comes first depends on the shuffle; the shape is the multiset of sizes
  return sizes.sort((a, b) => b - a).join('+');
}

const matching = async page => {
  await setLocale(page, 'uk');
  await page.evaluate(() => __start('verbs', ['tage af sted', 'stå op', 'gå ud'], 'match'));
  await page.focus('#matchLeft .match-cell'); await page.keyboard.press('Enter');
  const before = await state(page);
  await setLocale(page, 'pl');
  assert.deepEqual(await state(page), before, 'selection and order kept');
  // wrong pair by keyboard: the first selected cell is charged, the correction is localized
  const first = await page.$eval('.match-cell.sel', e => optionKey.get(e));
  await page.evaluate(k => [...document.querySelectorAll('.match-cell[data-side="en"]')].find(c => optionKey.get(c) !== k).focus(), first);
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(k => P.items[k].wrong, first), 1);
  for (const code of ['pl', 'en', 'uk']) {
    await setLocale(page, code);
    assert.deepEqual(await page.$$eval('#fb strong', s => s.map(e => [e.textContent, e.lang])), [[first.split('|')[1], 'da'], [await page.evaluate((k, c) => __support(k, c), first, code), code]]);
  }
  // one real pool of each split shape, plus an untouched 6+2 pool
  const shapes = await page.evaluate(() => {
    const found = {};
    for (const path of ['verbs', 'phrases']) DATA[path].categories.forEach((c, ci) => {
      for (const level of ['all', 'A1', 'A2', 'B1', 'B2', 'C1']) {
        const pool = c.items.filter(it => level === 'all' || it.cefr === level).map(it => ({ path, ci, it }));
        const rounds = pool.length >= 2 && matchRounds(pool);
        if (rounds) found[rounds.map(r => r.length).sort((a, b) => b - a).join('+')] ||= [path, ci, level];
      }
    });
    return found;
  });
  for (const shape of ['3+2', '2+2', '6+2']) {
    assert.ok(shapes[shape], 'no pool splits ' + shape);
    assert.equal(await playMatch(page, shapes[shape]), shape);
  }
};

const blockedPool = async page => {
  for (const code of LOCALES) {
    await setLocale(page, code);
    await page.evaluate(() => { setCefrFilter('A1'); go('modes', { path: 'verbs', ci: 5 }); });
    const store = await page.evaluate(() => localStorage.getItem(SKEY));
    await page.click('.mode:nth-child(3)');
    await page.click('.mode:nth-child(3)');
    assert.equal((await page.$$('#matchBlocked')).length, 1);
    assert.equal(await page.$('#gamewrap'), null);
    assert.deepEqual(await text(page, '#matchBlocked [role="status"]'), [await page.evaluate(c => DanskMesterGlosses.exception[c].status, code), code]);
    for (const other of LOCALES) {
      await setLocale(page, other);
      assert.deepEqual(await text(page, '#matchBlocked button'), [await page.evaluate(c => DanskMesterGlosses.exception[c].changeLevel, other), other]);
    }
    assert.equal(await page.evaluate(() => localStorage.getItem(SKEY)), store, 'nothing recorded');
    await page.focus('#matchBlocked button'); await page.keyboard.press('Enter');
    assert.deepEqual(await page.evaluate(() => [route.name, route.path, cefrFilter, document.activeElement.className]), ['path', 'verbs', 'A1', 'sd-select']);
  }
  await page.evaluate(() => { go('modes', { path: 'verbs', ci: 5 }); });
  await page.click('.mode:nth-child(1)');
  await page.waitForSelector('#opts .opt');
};

const screens = async page => {
  await setLocale(page, 'uk');
  await page.evaluate(() => { P = blankProgress(); for (const x of allItems('verbs').slice(0, 6)) recordAnswer(x.path, x.it, false, 0); go('stats'); });
  for (const code of ['uk', 'pl', 'en', 'uk']) {
    await setLocale(page, code);
    const rows = await page.$$eval('.list-item', r => r.map(e => [e.querySelector('.da').textContent, e.querySelector('.en').textContent, e.querySelector('.en').lang]));
    assert.ok(rows.length >= 10);
    for (const [da, meaning, lang] of rows) assert.deepEqual([meaning, lang], [await page.evaluate((k, c) => __support(k, c), 'verbs|' + da, code), code]);
  }
  await page.evaluate(() => { go('modes', { path: 'verbs', ci: 0 }); });
  for (const code of ['uk', 'pl', 'en', 'da']) {
    await setLocale(page, code);
    const expected = await page.evaluate(c => c === 'uk' || c === 'pl' ? DanskMesterGlosses.ui[c].matchDesc : DM.text('Forbind dansk ↔ engelsk'), code);
    assert.equal((await text(page, '.mode:nth-child(3) .mdesc'))[0], expected);
  }
  await setLocale(page, 'pl');
  await page.evaluate(() => __start('verbs', ['stå op', 'gå ud'], 'match'));
  assert.equal((await text(page, '[data-match-prompt]'))[0], await page.evaluate(() => DanskMesterGlosses.ui.pl.matchPrompt));
  await page.$$eval('.dc-tts-button', buttons => buttons.forEach(b => b.click()));
  const spoken = await page.evaluate(() => __spoken);
  assert.ok(spoken.length >= 2 && spoken.every(([lang, value]) => lang === 'da-DK' && !/[Ѐ-ӿ]/.test(value)), 'Danish-only speech');
};

/** Every mode at one viewport: languages, horizontal fit, target size, keyboard activation. */
const layout = async (page, code) => {
  const fits = async where => {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + .5), 'horizontal overflow ' + where);
    const small = await page.$$eval('#opts .opt, .match-cell, #matchBlocked button', n => n.filter(e => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length);
    assert.equal(small, 0, 'small target ' + where);
  };
  await page.evaluate(() => { P = blankProgress(); for (const x of allItems('verbs').slice(0, 6)) recordAnswer(x.path, x.it, false, 0); save(); });
  for (let mode = 1; mode <= 7; mode++) {
    await page.evaluate(() => { if (G) clearGameTimers(); go('modes', { path: 'verbs', ci: 0 }); });
    await fits('chooser');
    await page.focus('.mode:nth-child(' + mode + ')'); await page.keyboard.press('Enter');
    await fits('mode ' + mode);
    if (await page.$('#opts .opt')) {
      await assertQuestion(page, code);
      await page.focus('#opts .opt'); await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => G.total), 1);
      await fits('feedback ' + mode);
    }
  }
  // longest support texts
  await page.evaluate(() => __start('phrases', ['Vi følger op på det', 'Man skal ikke male fanden på væggen'], 'flash'));
  for (let card = 0; card < 2; card++) {
    await page.click('#flash');
    await fits('flash');
    assert.ok(await page.evaluate(() => {
      const box = s => document.querySelector('.face.back ' + s).getBoundingClientRect();
      const face = document.querySelector('.face.back').getBoundingClientRect(), t = box('.ftext');
      return t.top >= face.top && t.bottom <= face.bottom && box('.lbl').bottom <= t.top + 1 && t.bottom <= box('.hint').top + 1;
    }), 'long flashcard meaning clipped or overlapping');
    await page.click('#flashbtns button:last-child');
  }
  await page.evaluate(() => { go('stats'); });
  await fits('stats');
};

/** Support files that are missing, incomplete or old: labelled English, protection intact. */
const fallbacks = [
  ['missing gloss file', { '/dansk-mester-glosses.js': null }, ['uk', 'pl']],
  ['incomplete gloss file', { '/dansk-mester-glosses.js': s => s.replace('"verbs|stå op": {', '"verbs|gone": {') }, ['uk', 'pl']],
  ['stale gloss version', { '/dansk-mester-glosses.js': s => s.replace('"version": 1', '"version": 0') }, ['uk', 'pl']],
  ['old catalogue without Polish', { '/dansk-mester-support.js': s => s.replace('"pl": "Mistrz duńskiego"', '"pl": ""') }, ['pl']],
  ['incomplete catalogue', { '/dansk-mester-support.js': s => s.replace('"uk": "Головна"', '"uk": ""') }, ['uk', 'pl']],
  ['missing catalogue and glosses', { '/dansk-mester-glosses.js': null, '/dansk-mester-support.js': null }, ['uk', 'pl']]
];
const fallbackCase = codes => async page => {
  for (const code of codes) {
    await setLocale(page, code);
    await page.evaluate(() => __start('verbs', ['kigge på', 'stå op', 'gå ud'], 'mc', 'da2en'));
    await assertQuestion(page, 'en');
    for (let i = 0; i < 80; i++) {
      await page.evaluate(() => { G.idx = 0; nextQuestion(); });
      assert.ok(await page.evaluate(() => ![...document.querySelectorAll('#opts .opt')].some(b => optionKey.get(b) === 'verbs|se på' && G._key === 'verbs|kigge på')));
    }
    assert.equal(await page.evaluate(() => !!matchRounds(allItems('verbs').filter(x => ['kigge på', 'se på'].includes(x.it.da)))), false);
    await page.evaluate(() => { setCefrFilter('A1'); go('modes', { path: 'verbs', ci: 5 }); });
    await page.click('.mode:nth-child(3)');
    assert.deepEqual(await text(page, '#matchBlocked button'), ['Change level', 'en']);
    await page.evaluate(() => { setCefrFilter('all'); });
  }
};

const blockedStorage = () => Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('blocked'); } });

let passes = 0;
const run = async (label, options, fn) => { await withPage(options, fn); passes++; console.log('PASS ' + label); };
try {
  for (const width of WIDTHS) await run(`screenshot case tage af sted ${width}px`, { width }, screenshotCase);
  await run('150 targets × 2 directions × 4 locales: choices, order, RNG trace', {}, page => rngTrace(page, LOCALES, null));
  await run('wrong / correct / timeout feedback', {}, feedback);
  await run('flashcards', {}, flash);
  await run('matching and split pools', {}, matching);
  await run('blocked two-item pool', {}, blockedPool);
  await run('statistics, mode menu, match prompt, speech', {}, screens);
  await run('blocked storage', { init: blockedStorage }, async page => {
    await page.evaluate(() => __start('verbs', ['tage af sted', 'stå op'], 'mc', 'en2da'));
    await assertQuestion(page, 'uk');
    await page.evaluate(() => __button().click());
    assert.equal(await page.evaluate(() => G.correct), 1);
  });
  for (const width of WIDTHS) for (const theme of THEMES) for (const locale of LOCALES)
    await run(`all modes ${width}px ${theme} ${locale}`, { width, theme, locale }, page => layout(page, locale));
  for (const [label, files, codes] of fallbacks) {
    overrides = files;
    await run('fallback: ' + label, {}, fallbackCase(codes));
  }
  overrides = {};

  // ---- negative controls: each mutated page must fail its probe
  const mutation = (from, to) => ({
    [DM_PATH]: source => { assert.ok(source.includes(from), 'mutation target missing: ' + from); return source.replace(from, () => to); }
  });
  const trace = page => rngTrace(page, ['uk'], ['verbs|kigge på', 'verbs|se på', 'verbs|tage af sted', 'verbs|deltage i', 'verbs|gå med']);
  for (const [label, files, probe] of [
    ['text grading', mutation('const correct = optionKey.get(btn)===G._key;', 'const correct = btn.textContent===G._answer;'), screenshotCase],
    ['hardcoded language', mutation('setSupport(node,c==="en"?it.en:GLOSS.glosses[itemKey(path,it.da)][c],c);', 'setSupport(node,c==="en"?it.en:GLOSS.glosses[itemKey(path,it.da)][c],"en");'), screenshotCase],
    ['hardcoded direction', mutation('bindSupport(wrap.querySelector(".dir-tag"),paintDirection(ask));', 'bindSupport(wrap.querySelector(".dir-tag"),paintDirection("da2en"));'), screenshotCase],
    ['extra random call', mutation('const opts=shuffle([q,...picks]);', 'Math.random(); const opts=shuffle([q,...picks]);'), trace],
    ['leaked identity', mutation('optionKey.set(btn,keyOf(o));', 'optionKey.set(btn,keyOf(o)); btn.dataset.id=keyOf(o);'), screenshotCase],
    // all 150 targets: enough draws for an unfiltered first three to collide
    ['conflicting choices', mutation('const picks=pickDistractors(q,shuffle(others));', 'const picks=shuffle(others).slice(0,3);'), page => rngTrace(page, ['uk'], null)],
    ['conflicting match batches', mutation('if(usual.every(fairBatch)) return usual;', 'return usual;'), matching]
  ]) {
    overrides = files;
    await assert.rejects(withPage({}, probe), assert.AssertionError, 'mutation not detected: ' + label);
    passes++; console.log('PASS reject ' + label);
  }
  console.log(passes + ' passed');
} finally {
  await browser.close();
  await new Promise(r => server.close(r));
}
