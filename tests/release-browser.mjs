import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import { launch, smallTapTargets, unlabelledButtons } from './lib/harness.mjs';

const root = path.resolve(process.env.DIST || 'dist');
const output = path.resolve('test-output');
const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webp': 'image/webp' };
// Test below a path prefix as on GitHub Pages as well as at the origin root.
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let route = decodeURIComponent(url.pathname).replace(/^\/preview(?=\/)/, '');
    if (route.endsWith('/')) route += 'index.html';
    const file = path.resolve(root, '.' + route);
    if (!file.startsWith(root + path.sep)) throw new Error('Outside dist');
    const data = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }).end(data);
  } catch {
    res.writeHead(404).end('Not found');
  }
});
await fs.mkdir(output, { recursive: true });
await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).on('error', reject));
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
let failures = 0;
async function test(label, fn) {
  try { await fn(); console.log('PASS ' + label); }
  catch (error) { failures++; console.error('FAIL ' + label + ': ' + (error.stack || error)); }
}
async function withPage(width, mode, fn) {
  const ctx = await browser.createBrowserContext();
  try {
    const page = await ctx.newPage();
    await page.setViewport({ width, height: width < 500 ? 844 : 900, isMobile: width < 500, hasTouch: width < 500 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: mode }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
    // Remote fonts, metrics and translation services are not a prerequisite for offline gameplay.
    await page.setRequestInterception(true);
    page.on('request', request => {
      const url = request.url();
      void (url.startsWith(origin + '/') || /^(data|blob):/.test(url) ? request.continue() : request.abort()).catch(() => {});
    });
    const issues = [];
    page.on('pageerror', error => issues.push(error.message));
    page.on('response', r => { if (r.url().startsWith(origin + '/') && r.status() >= 400) issues.push(r.status() + ' ' + r.url()); });
    page.on('requestfailed', r => { if (r.url().startsWith(origin + '/') && r.failure()?.errorText !== 'net::ERR_ABORTED') issues.push(r.failure()?.errorText + ' ' + r.url()); });
    const go = async route => {
      const response = await page.goto(origin + route, { waitUntil: 'load', timeout: 15000 });
      assert.equal(response.status(), 200);
      assert.ok(await page.title(), 'Page has no title');
    };
    await fn(page, go);
    assert.deepEqual(issues, [], 'Browser errors or missing local assets');
  } finally { await ctx.close(); }
}
async function overflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), 'Horizontal overflow');
}
const antonyms = '/danish-antonyms-game.html';
try {
  browser = await launch();
  const sentenceMachine = '/saetningsmaskinen/index.html';
  const routes = new Set();
  for (const prefix of ['', '/preview']) {
    await test('Homepage links ' + (prefix || '/'), () => withPage(390, 'light', async (page, go) => {
      await go(prefix + '/index.html');
      const cards = await page.$$eval('a.sd-card[href]', links => links.map(a => a.getAttribute('href')));
      assert.ok(cards.length >= 16, 'Homepage game cards disappeared');
      for (const href of cards) {
        const url = new URL(href, origin + prefix + '/');
        assert.equal(url.origin, origin);
        assert.ok(url.pathname.startsWith(prefix + '/'));
        assert.equal((await fetch(url)).status, 200, href);
        if (!prefix) routes.add(url.pathname);
      }
    }));
  }
  for (const width of [390, 1440]) {
    for (const jsEnabled of [true, false]) {
      await test(width + 'px Sætningsmaskinen homepage click (JavaScript ' + (jsEnabled ? 'on' : 'off') + ')', () =>
        withPage(width, 'light', async (page, go) => {
          await page.setJavaScriptEnabled(jsEnabled);
          await go('/preview/');
          await overflow(page);
          const catalogue = await page.$$eval('#games a.sd-card',cards=>cards.map(a=>({href:a.getAttribute('href'),level:(a.querySelector('.lvl')||a.querySelector('.tags .sd-badge:last-child')).textContent.trim()})));
          const rank=level=>{const m=level.match(/^([ABC][12])(?:[-\u2013]([ABC][12]))?$/);assert.ok(m,level);return ['A1','A2','B1','B2','C1','C2'].indexOf(m[1])*10+['A1','A2','B1','B2','C1','C2'].indexOf(m[2]||m[1]);};
          const ranks=catalogue.map(x=>rank(x.level));
          assert.ok(ranks.every((v,i)=>!i||v>=ranks[i-1]),'Dashboard is not in ascending CEFR order');
          if(jsEnabled) {
            await page.type('#search','dansk');
            const filtered=await page.$$eval('#games a.sd-card',cs=>cs.map(a=>a.getAttribute('href')));
            assert.ok(filtered.length>0&&filtered.every((v,i)=>!i||catalogue.findIndex(x=>x.href===v)>catalogue.findIndex(x=>x.href===filtered[i-1])),'Search results changed CEFR order');
            await page.$eval('#search',e=>{e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));});
            assert.equal((await page.$$('#games a.sd-card')).length,catalogue.length);
          }
          const card = '#games a.sd-card[href="./saetningsmaskinen/index.html"]';
          await page.waitForSelector(card, { visible: true });
          assert.equal((await page.$$(card)).length, 1, 'Expected one Sætningsmaskinen card');
          assert.equal(await page.$eval(card + ' h3', el => el.textContent.trim()), 'Sætningsmaskinen');
          await page.$eval(card, el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          const [response] = await Promise.all([
            page.waitForNavigation({ waitUntil: 'load', timeout: 15000 }),
            page.click(card + ' h3')
          ]);
          assert.equal(response.status(), 200);
          assert.equal(new URL(page.url()).pathname, '/preview' + sentenceMachine);
          assert.match(await page.$eval('h1.title', el => el.textContent.trim()), /Sætningsmaskinen/);
        }));
    }
    for (const route of routes) {
      for (const prefix of ['', '/preview']) {
        await test(width + 'px ' + prefix + route, () => withPage(width, 'light', async (page, go) => {
          await go(prefix + route);
          await overflow(page);
          for (const [i, code] of (await page.$$eval('script:not([src])', scripts => scripts
            .filter(s => ['', 'text/javascript', 'application/javascript'].includes(s.type.toLowerCase()))
            .map(s => s.textContent))).entries()) {
            new vm.Script(code, { filename: prefix + route + ':inline-' + (i + 1) });
          }
        }));
      }
    }
    for (const mode of ['light', 'dark']) {
      await test(width + 'px ' + mode + ' Antonymer flow', () => withPage(width, mode, async (page, go) => {
        await go('/preview' + antonyms);
        await page.waitForSelector('#modeGrid .mode-btn', { visible: true });
        await page.screenshot({path: path.join(output, width + '-' + mode + '-home.png')});
        await page.focus('#modeGrid .mode-btn');
        await page.keyboard.press('Enter');
        await page.waitForSelector('#opts .option', { visible: true });
        assert.equal((await page.$$('#opts .option')).length, 4);
        await page.screenshot({path: path.join(output, width + '-' + mode + '-quiz.png')});
        await page.click('#opts .option');
        await page.waitForSelector('#feedbackArea .feedback', { visible: true });
        const before = await page.evaluate(() => JSON.parse(localStorage.getItem('modsat_danish_antonyms_v1')));
        assert.equal(before.totalQuestions, 1);
        assert.equal(before.correct + before.incorrect, 1);
        await page.focus('#nextBtn');
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => !document.querySelector('#opts .option.correct'));
        await overflow(page);
        await page.reload({waitUntil:'load'});
        const after = await page.evaluate(() => JSON.parse(localStorage.getItem('modsat_danish_antonyms_v1')));
        assert.equal(after.totalQuestions, before.totalQuestions);
        // Existing design debt is reported rather than silently restyled in pipeline work.
        console.log('Accessibility diagnostics:', JSON.stringify({
          smallTapTargets: (await smallTapTargets(page)).slice(0, 10),
          unlabelledButtons: (await unlabelledButtons(page)).slice(0, 10),
        }));
      }));
    }
  }
  await test('Antonymer existing XP, mastery and three legacy pair aliases survive reload', () =>
    withPage(390, 'light', async (page, go) => {
      await go('/preview/index.html');
      const key = 'modsat_danish_antonyms_v1';
      await page.evaluate(key => {
        localStorage.setItem(key, JSON.stringify({
          xp: 240, totalQuestions: 8, correct: 5, incorrect: 3, streak: 2,
          lastPlayedDate: new Date().toDateString(),
          mastery: { 'lys|mørk': 3, 'mørk|lys': 1, 'alvorlig|mild': 2, 'ulige|lige': 1 },
          mistakes: ['lys|mørk', 'mørk|lys', 'alvorlig|mild', 'ulige|lige'],
          settings: { examples: true },
        }));
      }, key);
      await go('/preview' + antonyms);

      const checkDashboard = async () => {
        await page.waitForSelector('#screen-dashboard:not(.hidden)', { visible: true });
        assert.deepEqual(await page.$$eval('#hudXP, #hudStreak, #stTotal, #stMastered, #stWeak',
          elements => elements.map(el => el.textContent)), ['240 XP', '2', '8', '1', '3']);
      };
      await checkDashboard();

      // A settings change persists the migrated progress without touching quiz scores.
      await page.focus('#navSettings');
      await page.keyboard.press('Enter');
      await page.waitForSelector('label[for="setExamples"]', { visible: true, timeout: 8000 });
      await page.focus('#setExamples');
      await page.keyboard.press('Space');
      const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
      assert.equal(saved.settings.examples, false);
      assert.deepEqual(saved.mastery, { 'mørk|lys': 3, 'mild|alvorlig': 2, 'lige|ulige': 1 });
      assert.deepEqual(saved.mistakes, ['mørk|lys', 'mild|alvorlig', 'lige|ulige']);
      assert.deepEqual([saved.xp, saved.totalQuestions, saved.correct, saved.incorrect], [240, 8, 5, 3]);

      await page.reload({ waitUntil: 'load' });
      await checkDashboard();
      assert.deepEqual(await page.evaluate(key => JSON.parse(localStorage.getItem(key)), key), saved);
    }));
  await test('Antonymer difficulty selector starts a filtered exercise', () =>
    withPage(390, 'light', async (page, go) => {
      await go('/preview' + antonyms);
      const chooser = await page.waitForSelector('::-p-text(Øv efter sværhedsgrad)', { visible: true });
      await chooser.evaluate(el => el.closest('button').focus());
      await page.keyboard.press('Enter');
      await page.waitForSelector('#screen-difficulty:not(.hidden) #difficultyPills .pill', { visible: true });
      const pills = await page.$$('#difficultyPills .pill');
      assert.deepEqual(await page.$$eval('#difficultyPills .pill', elements => elements.map(el => el.textContent)),
        ['Let', 'Middel', 'Svær', 'Blandet']);
      // The first-visit curtain can cover pointer clicks on the first frame.
      await page.waitForSelector('.sd-pre', { hidden: true });
      await pills[2].focus();
      await page.keyboard.press('Enter');
      await page.waitForSelector('#difficultyPills .pill:nth-child(3).active', { visible: true });
      await page.focus('#startDifficulty');
      await page.keyboard.press('Enter');
      await page.waitForSelector('#opts .option', { visible: true });
      assert.equal((await page.$$('#opts .option')).length, 4);
      assert.equal(await page.evaluate(() => session.pool.every(pair => pair.difficulty === 'Hard')), true);
    }));
  await test('Theme control stays consistent across tabs, reload and games', () => withPage(390, 'light', async (home, go) => {
    await go('/preview/index.html');
    const game = await home.browserContext().newPage();
    try {
      await game.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
      await game.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
      await game.goto(origin + '/preview' + antonyms, { waitUntil: 'load' });
      await game.waitForSelector('#sd-theme-btn', { visible: true });
      async function expectTheme(page, selector, current, action, label) {
        await page.waitForFunction((s, m) => (document.documentElement.dataset.theme || 'light') === m && !!document.querySelector(s), { timeout: 5000 }, selector, current);
        const button = await page.$eval(selector, element => ({
          text: element.textContent.trim(), label: element.getAttribute('aria-label'),
          pressed: element.getAttribute('aria-pressed'), width: element.getBoundingClientRect().width,
          palette: getComputedStyle(document.documentElement).colorScheme
        }));
        assert.equal(button.text, action, 'button should name the theme it will switch to');
        assert.equal(button.label, label);
        assert.equal(button.pressed, null, 'action name already explains the button');
        assert.equal(button.palette, current, 'computed palette must match the label');
        return button.width;
      }
      const gameButton = '#sd-theme-btn';
      const homeButton = '#themeBtn';
      const darkLabel = 'Skift til mørk tilstand', lightLabel = 'Skift til lys tilstand';
      const initialWidth = await expectTheme(game, gameButton, 'light', 'MØRK', darkLabel);
      await home.focus(homeButton);
      await home.keyboard.press('Enter');
      await expectTheme(home, homeButton, 'dark', 'LYS', lightLabel);
      assert.equal(await expectTheme(game, gameButton, 'dark', 'LYS', lightLabel), initialWidth);
      await game.reload({ waitUntil: 'load' });
      await expectTheme(game, gameButton, 'dark', 'LYS', lightLabel);
      await game.focus(gameButton);
      await game.keyboard.press('Enter');
      await expectTheme(home, homeButton, 'light', 'MØRK', darkLabel);
      await expectTheme(game, gameButton, 'light', 'MØRK', darkLabel);
      await game.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
      await expectTheme(game, gameButton, 'light', 'MØRK', darkLabel); // explicit light beats OS dark
      await home.evaluate(() => localStorage.removeItem('sd:theme'));
      await game.waitForFunction(() => !document.documentElement.hasAttribute('data-theme')
        && document.querySelector('#sd-theme-btn')?.textContent === 'LYS'
        && getComputedStyle(document.documentElement).colorScheme === 'dark');
    } finally { await game.close(); }
  }));
  await test('Antonymer matching mode', () => withPage(390, 'light', async (page, go) => {
    await go('/preview' + antonyms);
    const match = await page.waitForSelector('::-p-text(Find par)', {visible:true, timeout:8000});
    await match.evaluate(el => el.closest('button').focus());
    await page.keyboard.press('Enter');
    await page.waitForSelector('#colL .match-item', {visible:true, timeout:8000});
    assert.ok((await page.$$('#colR .match-item')).length > 1);
    await page.focus('#colL .match-item');
    await page.keyboard.press('Enter');
    await page.waitForSelector('#colL .match-item.selected', {visible:true, timeout:8000});
  }));
  await test('Antonymer timed mode', () => withPage(390, 'light', async (page, go) => {
    await go('/preview' + antonyms);
    const timed = await page.waitForSelector('::-p-text(Hurtigrunde)', {visible:true, timeout:8000});
    await timed.evaluate(el => el.closest('button').focus());
    await page.keyboard.press('Enter');
    await page.waitForSelector('#speedTimer', {visible:true, timeout:8000});
    await page.waitForFunction(() => Number(document.querySelector('#speedTimer').textContent) < 60, { timeout: 5000 });
  }));
} finally {
  if (browser) await browser.close();
  server.close();
}
process.exitCode = failures ? 1 : 0;
