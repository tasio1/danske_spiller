// First-Play behaviour of the homepage and Dansk Mester, in a real headless Chrome over file://.
// Usage: node tests/hmi-first-play.mjs [siteRoot=dist] [path/to/puppeteer-core]
// The second argument (or PUPPETEER_PACKAGE_DIR) reuses an existing install; otherwise tests/node_modules is used.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const site = path.resolve(process.argv[2] || 'dist');
const packageDir = process.argv[3] || process.env.PUPPETEER_PACKAGE_DIR;
const puppeteer = packageDir
  ? createRequire(path.resolve(packageDir, 'package.json'))(path.resolve(packageDir))
  : (await import('puppeteer-core')).default;
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const url = file => pathToFileURL(path.join(site, file)).href;
const HUB = 'index.html', DM = 'danske-phraser/dansk-mester.html';
const PRIMARY = '[data-hmi-primary]', HERO = '#heroPlay', CHOOSE = '.hero-text a[href="#spil"]';
const LOCALES = ['da', 'en', 'uk', 'pl'], THEMES = ['light', 'dark'], WIDTHS = [320, 390, 1440];
const PLAY_LABEL = { da: 'Spil: Dansk Mester', en: 'Play: Danish Master', uk: null, pl: null }; // uk/pl are read from the catalogue

// Catalogue order as published before this change. Each game: clicks after the hub card until an exercise is on screen.
const GAMES = [
  ['danske-phraser/dansk-mester.html', ['.path-card.verbs', '.screen .btn-row .btn:first-child', '.mode'], '#opts .opt'],
  ['en-og-et/index.html', ['.mode-card[data-mode=enet]'], '#btnEn'],
  ['kort-og-vej/index.html', ['[data-locale-map="0"]'], '#choices button'],
  ['beskedjagten/index.html', ['#start'], '.bj-choice'],
  ['butikslisten/index.html', ['[data-locale-aisle="0"]'], '#choices button'],
  ['tal-og-tid/index.html', ['#btn-play'], '#play-screen .opt, #play-screen input'],
  ['boejningsvaerkstedet/index.html', ['#btn-play'], '#play-screen input.answer, #play-screen .opt'],
  ['vaelg-et-svar/index.html', ['[data-locale-round="0"]'], '#choices button'],
  ['danish_flashcards/danish_flashcards_game/index.html', [], '.card-wrapper > *'],
  ['magiske_verber.html', ['.game-card', '#diffStart'], '#screen-game:not(.hidden) #qArea > *'],
  ['dansk-praepositioner.html', ['.mode-btn'], '#fillIn'],
  ['sammensatte-ord/index.html', ['#play'], '.ow-choice'],
  ['faste-makkerpar/index.html', ['[data-round="0"]'], '#choices button'],
  ['nutids-r-vaerksted/index.html', ['[data-locale-round="0"]'], '.proof button, #proof button'],
  ['falske-venner/index.html', ['[data-locale-round="0"]'], '#choices button'],
  ['pronomenmysteriet/index.html', ['#btn-play'], '#play-screen .opt'],
  ['tidsmaskinen/index.html', ['#btn-play'], '#play-screen .opt'],
  ['saetningsmaskinen/index.html', ['#btn-play'], '#play-screen .tile'],
  ['konjunktioner/konjunktioner.html', ['#startBtn'], '.candy'],
  ['forbindenor/Forbindenor.html', [], 'button.opt'],
  ['danish-antonyms-game.html', ['.mode-btn'], 'button.option'],
  ['ordstilling-detektiv/index.html', ['.casebtn'], '#playScreen .tile'],
  ['adverbs.html', [], '#game button:not(.dc-tts-button)'],
  ['laeseforstaaelse/index.html', ['#btn-play'], '.dc-quiz-option'],
  ['idiomjaeger.html', ['[onclick="renderPractice()"]', '[onclick="startPractice()"]'], '#choices .choice, input[type=text]'],
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
let failures = 0, passes = 0;
const only = new RegExp(process.argv[4] || '');
async function test(label, fn) {
  if (!only.test(label)) return;
  try { const note = await fn(); passes++; console.log('PASS ' + label + (note ? ' — ' + note : '')); }
  catch (error) { failures++; console.log('FAIL ' + label + ': ' + String(error.message || error).split('\n').slice(0, 4).join(' | ')); }
}
async function withPage(options, fn) {
  const { width = 390, height = 900, theme = 'light', locale, js = true, touch = width < 500, init } = options;
  const context = await browser.createBrowserContext();
  try {
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push('requestfailed: ' + r.url()); });
    await page.setViewport({ width, height, isMobile: touch, hasTouch: touch });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.setJavaScriptEnabled(js);
    if (locale) await page.evaluateOnNewDocument(code => { try { if (!localStorage.getItem('sd.locale.v1')) localStorage.setItem('sd.locale.v1', code); } catch {} }, locale);
    if (init) await page.evaluateOnNewDocument(init);
    const result = await fn(page);
    assert.deepEqual(errors, [], 'browser errors');
    return result;
  } finally { await context.close(); }
}
async function settle(page) {
  await page.waitForFunction(() => !document.querySelector('.sd-pre:not(.is-out)'), { polling: 100, timeout: 10000 }).catch(() => {});
  await sleep(250);
}
async function open(page, file) { await page.goto(url(file), { waitUntil: 'load' }); await settle(page); }
const visible = (page, selector, timeout = 5000) => page.waitForSelector(selector, { visible: true, timeout });
async function follow(page, action) {
  await Promise.all([page.waitForNavigation({ waitUntil: 'load', timeout: 15000 }), action()]);
  await settle(page);
}
/** Geometry of a control. `scroll` brings it into view first; the fold check must not. */
async function box(page, selector, scroll = true) {
  await visible(page, selector);
  return page.$eval(selector, (el, scroll) => {
    if (scroll) el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect(), i = 3;
    const points = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + i, r.top + i], [r.right - i, r.top + i], [r.left + i, r.bottom - i], [r.right - i, r.bottom - i]];
    return { top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height, vw: document.documentElement.clientWidth, vh: innerHeight,
      clipped: el.scrollWidth > el.clientWidth + 1, unobscured: points.every(([x, y]) => el.contains(document.elementFromPoint(x, y))) };
  }, scroll);
}
function assertUsable(b, name) {
  assert.ok(b.width >= 44 && b.height >= 44, `${name} smaller than 44px: ${Math.round(b.width)}x${Math.round(b.height)}`);
  assert.ok(b.left >= 0 && b.right <= b.vw + .5 && b.top >= 0 && b.bottom <= b.vh + .5, `${name} not fully visible: ${JSON.stringify(b)}`);
  assert.ok(!b.clipped, name + ' text clipped');
  assert.ok(b.unobscured, name + ' obscured');
}
const noOverflow = async (page, where) => assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), 'horizontal overflow on ' + where);
const state = page => page.evaluate(() => JSON.parse(localStorage.getItem('danskMester.v1')));
const scoreOf = p => ({ xp: p.xp, totalAnswered: p.totalAnswered, totalCorrect: p.totalCorrect, sessions: p.sessions, catScore: p.catScore, daily: p.daily, currentStreak: p.currentStreak, items: Object.entries(p.items).filter(([, r]) => r.seen || r.correct || r.wrong || r.level) });
const quiz = page => page.evaluate(() => G && ({ mode: G.cfg.mode, path: G.cfg.path, ci: G.cfg.ci, ret: G.cfg.ret, idx: G.idx, mixed: !!G.cfg.isMixed, pool: G.cfg.pool.map(x => x.path + '|' + x.ci + '|' + x.it.da).sort() }));
const category = (page, p, filter = 'all') => page.evaluate((p, filter) => DATA[p].categories[0].items.filter(it => filter === 'all' || it.cefr === filter).map(it => p + '|0|' + it.da).sort(), p, filter);
async function toPath(page, p) { await open(page, DM); await page.click('.path-card.' + p); await visible(page, '.cat'); }
const SEED = () => {
  if (localStorage.getItem('danskMester.v1')) return;
  localStorage.setItem('danskMester.v1', JSON.stringify({ xp: 140, currentStreak: 0, bestStreak: 2, lastActiveDate: null, totalAnswered: 9, totalCorrect: 7, sessions: 1,
    daily: {}, items: { 'verbs|stå op': { level: 2, correct: 2, wrong: 0, seen: 2, due: 0 } }, badges: ['first', 'xp100'], catScore: { 'verbs:0': 40 }, last: { path: 'phrases', cat: 0 } }));
};

try {
  console.log('Site root: ' + site + '\nChrome: ' + await browser.version());

  // 1. First Play is on the initial 390x900 screen.
  for (const locale of LOCALES) for (const theme of THEMES) {
    await test(`fold 390x900 ${locale} ${theme}`, () => withPage({ locale, theme }, async page => {
      await open(page, HUB);
      const firstCard = Math.round(await page.$eval('#games .card', e => e.getBoundingClientRect().top + scrollY));
      console.log(`INFO first card top ${locale} ${theme}: ${firstCard}px`);
      assert.ok(await page.$(HERO), 'no hero Play control');
      assert.equal(await page.evaluate(() => scrollY), 0);
      const b = await box(page, HERO, false);
      assertUsable(b, 'hero Play');
      const expected = await page.evaluate(code => code === 'da' ? 'Spil: Dansk Mester' : SjovtHomeLocale[code].play + ': ' + Sjovt.locale.gameTitle('./danske-phraser/dansk-mester.html', 'Dansk Mester', code).text, locale);
      if (PLAY_LABEL[locale]) assert.equal(expected, PLAY_LABEL[locale]);
      assert.deepEqual(await page.$eval(HERO, e => [e.textContent.trim(), e.lang, e.getAttribute('href'), e.classList.contains('sd-btn'), e.classList.contains('sd-card')]),
        [expected, locale, './danske-phraser/dansk-mester.html', true, false]);
      return `"${expected}" bottom ${Math.round(b.bottom)}px`;
    }));
  }

  // 2. Hub and path screen at every width, locale and theme.
  for (const width of WIDTHS) for (const locale of LOCALES) for (const theme of THEMES) {
    await test(`layout ${width}px ${locale} ${theme} hub + both path screens`, () => withPage({ width, locale, theme }, async page => {
      await open(page, HUB); await noOverflow(page, 'hub');
      assertUsable(await box(page, HERO), 'hero Play');
      assertUsable(await box(page, CHOOSE), 'choose link');
      for (const p of ['verbs', 'phrases']) {
        await toPath(page, p); await noOverflow(page, p);
        assertUsable(await box(page, PRIMARY), p + ' primary');
      }
    }));
  }

  // 3. Catalogue, choose anchor, no-JS and translation fallback.
  for (const locale of LOCALES) {
    await test(`catalogue and choose anchor ${locale}`, () => withPage({ locale }, async page => {
      await open(page, HUB);
      assert.deepEqual(await page.$$eval('#games a.sd-card', a => a.map(x => x.getAttribute('href'))), GAMES.map(g => './' + g[0]));
      const choose = await page.evaluate(code => code === 'da' ? 'Vælg spil' : SjovtHomeLocale[code].choose, locale);
      assert.deepEqual(await page.$eval(CHOOSE, e => [e.textContent.trim(), e.lang]), [choose, locale]);
      await page.click(CHOOSE);
      assert.equal(await page.evaluate(() => location.hash), '#spil');
    }));
  }
  await test('no JavaScript: static Play opens Dansk Mester', () => withPage({ js: false }, async page => {
    await page.goto(url(HUB), { waitUntil: 'load' });
    assertUsable(await box(page, HERO), 'static Play');
    assert.equal(await page.$eval(HERO, e => e.textContent.trim()), 'Spil: Dansk Mester');
    assert.equal((await page.$$('#games a.sd-card')).length, 25);
    await follow(page, () => page.click(HERO));
    assert.ok(page.url().endsWith('/danske-phraser/dansk-mester.html'));
  }));
  await test('missing translation catalogue falls back to Danish', () => withPage({ locale: 'en', init: () => Object.defineProperty(window, 'SjovtHomeLocale', { get: () => undefined, set: () => {} }) }, async page => {
    await open(page, HUB);
    assert.deepEqual(await page.$eval(HERO, e => [e.textContent.trim(), e.lang]), ['Spil: Dansk Mester', 'da']);
    assert.equal(await page.$eval(CHOOSE, e => e.textContent.trim()), 'Vælg spil');
    assert.ok(await page.$eval('.sd-home-locale-status', e => !e.hidden && e.compareDocumentPosition(document.querySelector('#heroPlay')) === Node.DOCUMENT_POSITION_FOLLOWING), 'status must sit before Play');
  }));
  await test('blocked localStorage: hero route still reaches a question', () => withPage({ init: () => Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('blocked'); } }) }, async page => {
    await open(page, HUB);
    await follow(page, () => page.click(HERO));
    await page.click('.path-card.verbs'); await (await visible(page, PRIMARY)).click();
    await visible(page, '#opts .opt');
  }));

  // 4. Keyboard and touch: hero, path, primary.
  await test('keyboard: three Enter presses reach a question', () => withPage({ width: 1440 }, async page => {
    await open(page, HUB);
    const tabTo = async selector => {
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press('Tab');
        if (await page.evaluate(s => document.activeElement?.matches(s), selector)) return;
      }
      assert.fail('not reachable by Tab: ' + selector);
    };
    await tabTo(HERO);
    assert.ok(await page.$eval(HERO, e => { const s = getComputedStyle(e); return s.outlineStyle !== 'none' || s.boxShadow !== 'none'; }), 'no focus ring');
    await follow(page, () => page.keyboard.press('Enter'));
    await tabTo('.path-card.verbs'); await page.keyboard.press('Enter');
    await tabTo(PRIMARY); await page.keyboard.press('Enter');
    await visible(page, '#opts .opt');
    assert.equal((await state(page)).totalAnswered, 0);
  }));
  await test('touch: three taps reach a question', () => withPage({ width: 390, touch: true }, async page => {
    await open(page, HUB);
    await follow(page, async () => (await visible(page, HERO)).tap());
    await (await visible(page, '.path-card.phrases')).tap();
    await (await visible(page, PRIMARY)).tap();
    await visible(page, '#opts .opt');
    assert.equal((await quiz(page)).path, 'phrases');
  }));

  // 5. Primary button semantics for both paths.
  for (const p of ['verbs', 'phrases']) {
    await test(`primary ${p}: exact mode, pool, P.last; no score change; same state as old route; reload`, () => withPage({ init: SEED }, async page => {
      await toPath(page, p);
      assert.equal(await page.$eval(PRIMARY, e => e.textContent.trim()), 'Start med kategori 1 · Flervalg');
      const before = await state(page), keys = await page.evaluate(() => Object.keys(localStorage).sort());
      await page.click(PRIMARY); await visible(page, '#opts .opt');
      const q = await quiz(page), after = await state(page);
      assert.deepEqual([q.mode, q.path, q.ci, q.idx, q.mixed], ['mc', p, 0, 0, false]);
      assert.deepEqual(q.ret, { name: 'modes', path: p, ci: 0 });
      assert.deepEqual(q.pool, await category(page, p));
      assert.deepEqual(after.last, { path: p, cat: 0 });
      assert.deepEqual(scoreOf(after), scoreOf(before));
      assert.deepEqual(await page.evaluate(() => Object.keys(localStorage).sort()), keys);
      // the established two-step route must leave identical progress
      await toPath(page, p); await page.click('.cat'); await (await visible(page, '.mode')).click(); await visible(page, '#opts .opt');
      assert.deepEqual(await state(page), after);
      await page.reload({ waitUntil: 'load' }); await settle(page);
      assert.deepEqual((await state(page)).last, { path: p, cat: 0 });
      assert.deepEqual(scoreOf(await state(page)), scoreOf(before));
      await page.click('.card .btn'); await visible(page, '.mode-grid');
      return `${q.pool.length} items`;
    }));
    await test(`quit, continue and replay ${p}`, () => withPage({}, async page => {
      await toPath(page, p);
      await page.click(PRIMARY); await visible(page, '#opts .opt');
      await page.click('.back'); await visible(page, '.mode-grid');
      assert.equal((await state(page)).totalAnswered, 0);
      await page.click('.back'); await visible(page, PRIMARY);
      await page.click(PRIMARY); await visible(page, '#opts .opt');
      const pool = (await quiz(page)).pool;
      for (let i = 0; i < pool.length; i++) {
        await page.waitForFunction(i => G.idx === i && !G._answered && document.querySelector('#opts .opt:not(:disabled)'), { polling: 50 }, i);
        await page.evaluate(() => [...document.querySelectorAll('#opts .opt')].find(b => b.textContent === G._answer).click());
      }
      await visible(page, '#finishBtnRow button');
      assert.equal((await state(page)).totalCorrect, pool.length);
      await page.click('#finishBtnRow button:first-child'); await visible(page, '#opts .opt');
      assert.deepEqual((await quiz(page)).pool, pool);
      await page.click('.back'); await visible(page, '.mode-grid');
      await page.click('.back'); await visible(page, '.cat');
      assert.equal(await page.$$eval('.cat', c => c[1].classList.contains('locked')), false, 'category 2 should unlock after a perfect round');
      return `${pool.length} answers, replay same pool`;
    }));
  }

  // 6. CEFR filter, locked categories, all modes.
  for (const filter of ['A1', 'A2']) {
    await test(`filter ${filter}: primary uses only that level`, () => withPage({}, async page => {
      await toPath(page, 'verbs'); await page.select('.sd-select', filter);
      await page.click(PRIMARY); await visible(page, '#opts .opt');
      assert.deepEqual((await quiz(page)).pool, await category(page, 'verbs', filter));
    }));
  }
  for (const filter of ['B1', 'B2', 'C1']) {
    await test(`filter ${filter}: verbs category 1 lands on the chooser with a toast`, () => withPage({}, async page => {
      await toPath(page, 'verbs'); await page.select('.sd-select', filter);
      await page.click(PRIMARY); await visible(page, '.mode-grid');
      assert.equal(await page.$('#gamewrap'), null);
      assert.match(await page.$eval('#toast.show', e => e.textContent), /Ingen udtryk i denne kategori/);
      assert.deepEqual((await state(page)).last, { path: 'verbs', cat: 0 });
      assert.equal((await state(page)).totalAnswered, 0);
    }));
  }
  await test('locked category stays locked', () => withPage({}, async page => {
    for (const p of ['verbs', 'phrases']) {
      await toPath(page, p);
      const second = (await page.$$('.cat'))[1];
      assert.equal(await second.evaluate(e => e.getAttribute('aria-disabled')), 'true');
      await second.click();
      await visible(page, '#toast.show');
      assert.equal(await page.$('.mode-grid'), null);
    }
  }));
  for (const p of ['verbs', 'phrases']) {
    await test(`all seven modes stay playable via the category card (${p})`, () => withPage({ init: SEED }, async page => {
      await toPath(page, p);
      await page.evaluate(p => { DATA[p].categories[0].items.slice(0, 5).forEach(it => { Object.assign(itemRec(p, it.da), { seen: 3, correct: 0, wrong: 3 }); }); }, p);
      await page.click('.cat'); await visible(page, '.mode-grid');
      const ready = ['#opts .opt', '#flash', '.match-cell', '#tpill', '#opts .opt', '#opts .opt', '#opts .opt'];
      for (let i = 0; i < ready.length; i++) {
        assert.equal((await page.$$('.mode')).length, 7);
        await (await page.$$('.mode'))[i].click();
        await visible(page, ready[i]).catch(e => { throw new Error(`mode ${i} did not start: ${e.message}`); });
        await page.evaluate(() => scrollTo(0, 0)); // the sticky menu bar covers the quit link when the page stays scrolled
        await page.click('.back');
        await visible(page, '.mode-grid').catch(e => { throw new Error(`mode ${i} quit did not return: ${e.message}`); });
      }
    }));
  }

  // 7. A double click or double tap on the primary button must not answer the first question.
  // An option is moved under the pointer before the second press, so the check does not depend on random layout.
  for (const width of WIDTHS) for (const locale of LOCALES) {
    await test(`double click primary ${width}px ${locale}`, () => withPage({ width, locale }, async page => {
      const press = (x, y) => width < 500 ? page.touchscreen.tap(x, y) : page.mouse.click(x, y);
      for (const p of ['verbs', 'phrases']) for (const gap of [30, 300]) {
        await toPath(page, p);
        const b = await box(page, PRIMARY);
        const x = b.left + b.width / 2, y = b.top + b.height / 2;
        await press(x, y);
        await visible(page, '#opts .opt');
        await sleep(gap);
        const under = await page.evaluate((x, y) => {
          const option = document.querySelector('#opts .opt'), r = option.getBoundingClientRect();
          option.style.transform = `translate(${x - r.left - r.width / 2}px, ${y - r.top - r.height / 2}px)`;
          option.style.position = 'relative'; option.style.zIndex = 9999;
          return document.elementFromPoint(x, y) === option;
        }, x, y);
        assert.ok(under, 'no option under the pointer');
        await press(x, y);
        assert.equal(await page.evaluate(() => G.total), 0, `${p} recorded an answer (gap ${gap} ms)`);
        await sleep(600); // a deliberate later press on the same spot does answer
        await press(x, y);
        assert.equal(await page.evaluate(() => G.total), 1, p + ' later press ignored');
      }
    }));
  }
  await test('an immediate deliberate answer elsewhere counts', () => withPage({}, async page => {
    await toPath(page, 'verbs');
    await page.click(PRIMARY);
    await (await visible(page, '#opts .opt:last-child')).click();
    assert.equal(await page.evaluate(() => G.total), 1);
  }));

  // 8. Every game is at most three real actions from the hub.
  const counts = [];
  for (const [file, steps, ready] of GAMES) {
    await test(`route ${file}`, () => withPage({}, async page => {
      await open(page, HUB);
      const card = `#games a.sd-card[href="./${file}"] h3`;
      await box(page, card);
      await follow(page, () => page.click(card));
      let actions = 1;
      const isReady = () => page.$$eval(ready, els => els.some(e => e.checkVisibility()));
      const queue = [...steps];
      while (!(await isReady()) && queue.length) {
        await (await visible(page, queue.shift())).click();
        actions++;
        await sleep(400);
      }
      await visible(page, ready);
      counts.push(actions);
      assert.ok(actions <= 3, actions + ' actions');
      return actions + ' actions';
    }));
  }
  await test('hero route to a Dansk Mester question takes three clicks', () => withPage({}, async page => {
    await open(page, HUB);
    await follow(page, () => page.click(HERO));
    await page.click('.path-card.verbs'); await (await visible(page, PRIMARY)).click();
    await visible(page, '#opts .opt');
  }));
  console.log(`Routes measured: ${counts.length}; within 3 actions: ${counts.filter(n => n <= 3).length}`);

  // 9. Narrow phones: header controls and mode buttons stay inside their panel, and no text leaves its own box.
  // scrollWidth alone cannot see a control that sticks out of a panel but not out of the page.
  const NARROW = [
    ['danish-antonyms-game.html', [['header.topbar', 'header.topbar button'], ['#screen-dashboard', '#modeGrid .mode-btn']]],
    ['dansk-praepositioner.html', [['.dex', '.dex h1, .dex p'], ['#menu > .card', '#menuGrid .mode-btn'], ['.sd-about', '.sd-about h2']]],
  ];
  for (const [file, groups] of NARROW) for (const width of [320, 359, 360, 375, 389, 390]) for (const locale of LOCALES) {
    await test(`narrow ${file} ${width}px ${locale}`, () => withPage({ width, locale }, async page => {
      await open(page, file);
      assert.equal(await page.evaluate(() => Sjovt.locale.get()), locale);
      for (const [, controls] of groups) await visible(page, controls);
      await page.evaluate(() => document.fonts.ready);
      const outside = await page.evaluate(groups => groups.flatMap(([panelSelector, controls]) => {
        const panel = document.querySelector(panelSelector), p = panel.getBoundingClientRect(), s = getComputedStyle(panel);
        const left = p.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft);
        const right = p.right - parseFloat(s.borderRightWidth) - parseFloat(s.paddingRight);
        return [...document.querySelectorAll(controls)].filter(el => el.checkVisibility()).flatMap(el => {
          const r = el.getBoundingClientRect(), name = `${controls} "${el.textContent.trim().slice(0, 30)}"`, found = [];
          if (r.left < left - .5 || r.right > right + .5) found.push(`${name} outside ${panelSelector}: ${r.left}-${r.right} not in ${left}-${right}`);
          const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
          for (let node = texts.nextNode(); node; node = texts.nextNode()) {
            if (!node.textContent.trim()) continue;
            range.selectNodeContents(node);
            if ([...range.getClientRects()].some(t => t.width > 1 && (t.left < r.left - 1 || t.right > r.right + 1))) found.push(`${name} text leaves its box`);
          }
          return found;
        });
      }), groups);
      assert.deepEqual(outside, [], 'containment');
      await noOverflow(page, file);
      if (width === 320 && file === 'danish-antonyms-game.html') {
        const oneRow = await page.evaluate(() => {
          const a = document.querySelector('header.topbar .brand').getBoundingClientRect(), b = document.querySelector('#navSettings').getBoundingClientRect();
          return b.top < a.bottom && a.top < b.bottom;
        });
        return 'header ' + (oneRow ? 'on one row' : 'wrapped'); // reported for visual review, not asserted
      }
    }));
  }
} finally {
  await browser.close();
}
console.log(`${passes} passed, ${failures} failed`);
process.exitCode = failures ? 1 : 0;
