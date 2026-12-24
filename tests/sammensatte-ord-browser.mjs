import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(process.env.OW_SITE_ROOT || '.');
const slug = '/sammensatte-ord/index.html';
const fileURL = pathToFileURL(path.join(root, slug.slice(1))).href;
const mime = { '.js':'text/javascript', '.html':'text/html; charset=utf-8', '.css':'text/css',
  '.woff2':'font/woff2', '.svg':'image/svg+xml', '.png':'image/png' };
const server = createServer(async (req, res) => {
  try {
    const route = new URL(req.url, 'http://localhost').pathname.replace(/^\/preview(?=\/)/, '');
    const file = path.resolve(root, '.' + route);
    if (!file.startsWith(root + path.sep)) throw new Error('Bad path');
    const bytes = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    res.end(bytes);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}`;
const key = 'sd:sammensatte-ord:v1:state';
let browser, passed = 0;
const e = (page, selector, read = el => el.textContent.trim()) => page.$eval(selector, read);
const visible = (p, s) => e(p, s, el => !el.hidden && el.getClientRects().length > 0);
const focused = p => p.evaluate(() => document.activeElement.id);
const data = p => p.evaluate(() => ORDVAERKSTEDET_DATA);
async function ready(page, href) {
  const response = await page.goto(href, { waitUntil: 'networkidle0' });
  assert.ok(!response || response.ok());
  await page.waitForFunction(() => !document.querySelector('.sd-pre:not(.is-out)') ||
    getComputedStyle(document.querySelector('.sd-pre')).pointerEvents === 'none', { timeout: 5000 });
}
async function group(label, href, width, run, init, dark = false, reduce = true) {
  const ctx = await browser.createBrowserContext();
  try {
    const p = await ctx.newPage();
    const errors = [];
    p.on('pageerror', error => errors.push(error.message));
    p.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    p.on('requestfailed', request => { if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(request.url()); });
    p.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
    await p.setViewport({ width, height: width < 500 ? 844 : 900, isMobile: width < 500, hasTouch: width < 500 });
    await p.emulateMediaFeatures([{ name:'prefers-color-scheme', value:dark ? 'dark' : 'light' },
      { name:'prefers-reduced-motion', value:reduce ? 'reduce' : 'no-preference' }]);
    if (init) await p.evaluateOnNewDocument(init, key);
    await ready(p, href);
    await run(p);
    assert.deepEqual(errors, []);
    console.log('PASS ' + label);
    passed++;
  } finally { await ctx.close(); }
}

async function start(p, mode = 'build') {
  if (mode === 'mixed') await p.click('label:has([value="mixed"])');
  await p.click('#play');
  assert.equal(await focused(p), 'prompt');
}
async function current(p, items) {
  const context = await e(p, '#prompt', el => [...el.childNodes].filter(n => n.className !== 'ow-sr').map(n => n.textContent).join(''));
  const item = items.find(row => row.context === context);
  assert.ok(item, context);
  return item;
}
async function play(p, howMany, wrong = []) {
  const items = await data(p), seen = [], sides = [];
  for (let i = 0; i < howMany; i++) {
    assert.equal(await e(p, '#counter'), `${i + 1} / ${howMany}`);
    const item = await current(p, items);
    seen.push(item);
    const buttons = await p.$$('.ow-choice');
    const words = await p.$$eval('.ow-choice', els => els.map(el => el.textContent));
    assert.deepEqual([...words].sort(), [...item.choices].sort());
    const correctSide = words.indexOf(item.correct);
    sides.push(correctSide);
    const fail = wrong.includes(i);
    await buttons[fail ? 1 - correctSide : correctSide].click();
    assert.match(await e(p, '#feedback'), fail ? /^✗/ : /^✓/);
    assert.equal(await focused(p), 'next');
    assert.equal(await p.$$eval('.ow-choice', els => els.every(el => el.disabled)), true);
    await p.evaluate(() => document.querySelectorAll('.ow-choice').forEach(button => button.click()));
    assert.match(await e(p, '#feedback'), fail ? /^✗/ : /^✓/);
    await p.keyboard.press('Enter');
  }
  assert.equal(new Set(seen.map(r => r.id)).size, howMany);
  if (howMany === 6) assert.equal(sides.filter(side => side === 0).length, 3);
  assert.equal(await visible(p, '#result'), true);
  assert.equal(await e(p, '#score'), `${howMany - wrong.length} af ${howMany}`);
  return seen;
}
async function fit(p) {
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
  const panel = await p.$eval('.ow-panel:not([hidden])', el => {
    const { left, right } = el.getBoundingClientRect();
    return [left, innerWidth - right];
  });
  assert.ok(panel.every(inset => inset >= 12), JSON.stringify(panel));
  const tiny = await p.$$eval('.ow button', els => els.filter(el => el.getClientRects().length).filter(el => {
    const rect = el.getBoundingClientRect(); return rect.width < 44 || rect.height < 44;
  }).map(el => el.id));
  assert.deepEqual(tiny, []);
}

try {
  browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
    headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
  await group('desktop HTTP, all 12 compound prompts, wrong-answer replay, score lock and exhaustion', url + slug, 1440, async p => {
    await start(p);
    await p.click('#hint');
    assert.equal(await e(p, '#hint', el => el.getAttribute('aria-expanded')), 'true');
    assert.equal(await visible(p, '#hint-text'), true);
    assert.equal(await visible(p, '#next'), false);
    await p.click('#hint');
    assert.equal(await visible(p, '#hint-text'), false);
    const first = await play(p, 6, [0, 3]);
    await p.click('#misses');
    const practiced = await play(p, 2);
    assert.deepEqual(practiced.map(r => r.id), [first[0].id, first[3].id]);
    const old = await p.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
    assert.equal(old.last.score, 4);
    await p.click('#replay');
    const second = await play(p, 6);
    assert.equal(new Set([...first, ...second].map(r => r.id)).size, 12);
    assert.equal(await visible(p, '#misses'), false);
    assert.equal(await e(p, '#replay'), 'Start forfra');
  }, undefined, false, false);
  await group('360px dark under a URL prefix, all 12 mixed prompts and minimum tap sizes', url + '/preview' + slug, 360, async p => {
    assert.equal(await p.evaluate(() => Sjovt.theme.get()), 'dark');
    await fit(p);
    await start(p, 'mixed');
    await fit(p);
    assert.equal(await p.evaluate(() => Sjovt.reduced()), true);
    const a = await play(p, 6);
    assert.equal(a.filter(r => r.correct.includes(' ')).length, 3);
    await p.click('#replay');
    const b = await play(p, 6);
    assert.equal(b.filter(r => r.correct.includes(' ')).length, 3);
    assert.equal(new Set([...a, ...b].map(r => r.id)).size, 12);
    await fit(p);
  }, undefined, true);
  await group('390px file:// click and keyboard, actual theme switch and shared mute', fileURL, 390, async p => {
    await fit(p);
    const before = await p.evaluate(() => Sjovt.theme.get());
    await p.click('#sd-theme-btn');
    assert.notEqual(await p.evaluate(() => Sjovt.theme.get()), before);
    const muteBefore = await e(p, '#sd-sound-btn', el => el.getAttribute('aria-pressed'));
    await p.click('#sd-sound-btn');
    assert.notEqual(await e(p, '#sd-sound-btn', el => el.getAttribute('aria-pressed')), muteBefore);
    await p.focus('#play'); await p.keyboard.press('Enter');
    assert.equal(await focused(p), 'prompt');
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(() => document.activeElement.classList.contains('ow-choice')), true);
    await p.keyboard.press('Space');
    assert.equal(await focused(p), 'next');
    await p.keyboard.press('Enter');
    assert.equal(await focused(p), 'prompt');
    assert.equal(await e(p, '#counter'), '2 / 6');
    await fit(p);
  });
  await group('persistent preferences and results, reset cancel/confirm, preserves unrelated keys', url + slug, 390, async p => {
    await p.evaluate(() => localStorage.setItem('another-game', 'keep'));
    await start(p, 'mixed');
    await play(p, 6, [1]);
    await ready(p, url + slug);
    assert.match(await e(p, '#last'), /5 af 6/);
    assert.equal(await p.$eval('[value="mixed"]', el => el.checked), true);
    await p.click('#saved-misses');
    await play(p, 1);
    await p.click('#menu-result');
    p.once('dialog', d => d.dismiss());
    await p.click('#reset');
    assert.equal(await visible(p, '#last'), true);
    p.once('dialog', d => d.accept());
    await p.click('#reset');
    assert.equal(await visible(p, '#last'), false);
    assert.equal(await p.evaluate(key => localStorage.getItem(key), key), null);
    assert.equal(await p.evaluate(() => localStorage.getItem('another-game')), 'keep');
  });
  await group('blocked storage and no speech support still allow a complete round', url + slug, 360, async p => {
    await start(p);
    assert.equal(await visible(p, '#speech-note'), true);
    assert.equal(await visible(p, '#listen'), false);
    await play(p, 6);
  }, () => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
    Object.defineProperty(window, 'speechSynthesis', { value: undefined });
  });
  await group('Danish speech uses a pause and never reads the answer', url + slug, 1440, async p => {
    await start(p);
    assert.equal(await visible(p, '#listen'), true);
    const item = await current(p, await data(p));
    await p.click('#listen');
    assert.deepEqual(await p.evaluate(() => window.spoken), {
      text: item.context.replace('___', ' … ').replace(/\s+/g, ' '), lang: 'da-DK', rate: .9
    });
  }, () => {
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(text) {this.text = text;} } });
    Object.defineProperty(window, 'speechSynthesis', { value: {
      getVoices: () => [{ lang:'da-DK', name:'Danish test voice' }],
      addEventListener() {}, cancel() {}, speak(u) { window.spoken = { text:u.text, lang:u.lang, rate:u.rate }; u.onend(); }
    } });
  });
  await group('removed ID and corrupt stored state recover without blocking play', url + slug, 390, async p => {
    assert.equal(await visible(p, '#last'), true);
    assert.equal(await visible(p, '#saved-misses'), false);
    await start(p);
    assert.equal(await visible(p, '#round'), true);
  }, key => localStorage.setItem(key, '{"mode":"build","last":{"mode":"build","score":5,"missed":["S999"]}}'));
  await group('malformed state is ignored', url + slug, 390, async p => {
    assert.equal(await visible(p, '#last'), false);
    await start(p);
    assert.equal(await visible(p, '#round'), true);
  }, key => localStorage.setItem(key, '{"mode":'));
  await group('invalid data shows the fallback and leaves storage untouched', url + slug, 360, async p => {
    assert.equal(await visible(p, '#unavailable'), true);
    assert.equal(await visible(p, '#play'), false);
    assert.equal(await p.evaluate(key => localStorage.getItem(key), key), 'unchanged');
  }, key => {
    localStorage.setItem(key, 'unchanged');
    Object.defineProperty(window, 'ORDVAERKSTEDET_DATA', { set() {}, get:() => [] });
  });
  if (process.env.OW_PORTABLE) await group('standalone HTML file plays with no missing resources', pathToFileURL(process.env.OW_PORTABLE).href, 390, async p => {
    await fit(p);
    await start(p, 'mixed');
    await play(p, 6);
  });
  console.log(`All ${passed} browser groups passed`);
} finally {
  await browser?.close();
  server.close();
}
