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
    for (const route of routes) {
      await test(width + 'px ' + route, () => withPage(width, 'light', async (page, go) => {
        await go(route);
        await overflow(page);
        for (const [i, code] of (await page.$$eval('script:not([src])', scripts => scripts
          .filter(s => ['', 'text/javascript', 'application/javascript'].includes(s.type.toLowerCase()))
          .map(s => s.textContent))).entries()) {
          new vm.Script(code, { filename: route + ':inline-' + (i + 1) });
        }
      }));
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
