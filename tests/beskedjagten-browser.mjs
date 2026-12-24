import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const dir = path.resolve(process.env.BJ_SITE_ROOT || '.');
const target = '/beskedjagten/index.html';
const file = pathToFileURL(path.resolve(dir, '.' + target)).href;
const mime = { '.js':'text/javascript', '.html':'text/html; charset=utf-8', '.css':'text/css',
  '.woff2':'font/woff2', '.svg':'image/svg+xml', '.png':'image/png' };
const server = createServer(async (req, res) => {
  try {
    const route = new URL(req.url,'http://localhost').pathname.replace(/^\/preview(?=\/)/,'');
    const resolved = path.resolve(dir,'.'+route);
    if (!resolved.startsWith(dir+path.sep)) throw Error('Path outside root');
    const bytes=await fs.readFile(resolved);
    res.writeHead(200,{'Content-Type':mime[path.extname(resolved)] || 'application/octet-stream'}).end(bytes);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url = `http://127.0.0.1:${server.address().port}`;
let browser, passes=0;
const e = (p,s,fn=el=>el.textContent.trim()) => p.$eval(s,fn);
const visible = (p,s) => e(p,s,el=>el.getClientRects().length>0);
const focused = p => p.evaluate(()=>document.activeElement.id);
const bank = p => p.evaluate(()=>window.BESKEDJAGTEN_DATA);
const cardButton = '.bj-choice';
async function group(label, href, width, act, init, dark = false, reduce = true) {
  const ctx=await browser.createBrowserContext();
  try {
    const p=await ctx.newPage(), issues=[], external=[];
    p.on('pageerror',err=>issues.push(err.message));
    p.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
    p.on('requestfailed',q=>{if(q.failure()?.errorText!=='net::ERR_ABORTED')issues.push(q.url());});
    p.on('request',q=>{if(q.url().startsWith('http')&&!q.url().startsWith(url+'/'))external.push(q.url());});
    p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url());});
    await p.setViewport({width,height:width<500?810:900,isMobile:width<500,hasTouch:width<500});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'},
      {name:'prefers-reduced-motion',value:reduce?'reduce':'no-preference'}]);
    if(init)await p.evaluateOnNewDocument(init);
    const response=await p.goto(href,{waitUntil:'networkidle0'});
    assert.ok(!response||response.ok());
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'),{timeout:10000});
    await act(p);
    assert.deepEqual(issues,[]);
    assert.deepEqual(external,[]);
    console.log('PASS '+label);
    passes++;
  } finally { await ctx.close(); }
}
async function fit(p) {
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
  assert.ok(await e(p,'.bj-panel:not([hidden])',el=>{
    const rect=el.getBoundingClientRect();return rect.left>=12&&rect.right<=innerWidth-12;
  }));
  assert.deepEqual(await p.$$eval('.bj button',els=>els.filter(el=>{
    if(!el.getClientRects().length)return false;
    const rect=el.getBoundingClientRect();return rect.width<44||rect.height<44;
  }).map(el=>el.textContent)),[]);
}
async function start(p,selector='#start') {
  await p.click(selector);
  assert.equal(await focused(p),'question');
  assert.equal(await visible(p,'#old'),true);
  assert.equal(await visible(p,'#new'),true);
}
async function play(p,count,missAt=[],snap) {
  const data=await bank(p),seen=[],sides=[];
  for(let i=0;i<count;i++){
    assert.equal(await e(p,'#counter'),`${i+1} / ${count}`);
    const old=await e(p,'#old'), next=await e(p,'#new');
    const row=data.find(r=>r.template.replace('{værdi}',r.old)===old);
    assert.ok(row,old);
    assert.equal(next,row.template.replace('{værdi}',row.new));
    seen.push(row);
    const label=v=>row.kind==='time'?'kl. '+v:v;
    const opts=await p.$$eval(cardButton,els=>els.map(x=>x.textContent));
    assert.deepEqual([...opts].sort(),[label(row.old),label(row.new)].sort());
    const correctSide=opts.indexOf(label(row.new));
    sides.push(correctSide);
    const wrong=missAt.includes(i);
    const buttons=await p.$$(cardButton);
    await buttons[wrong?1-correctSide:correctSide].click();
    assert.match(await e(p,'#feedback'),wrong?/^✗ Ikke helt/:/^✓ Rigtigt/);
    const fb=await e(p,'#feedback');
    assert.ok(fb.includes(row.new) && fb.includes(row.old));
    assert.equal(await focused(p),'next');
    assert.equal(await p.$$eval(cardButton,els=>els.every(el=>el.disabled)),true);
    await p.$$eval(cardButton,els=>els.forEach(el=>el.click()));
    assert.equal(await e(p,'#feedback'),fb);
    assert.equal(await e(p,'#old'),old);
    assert.equal(await e(p,'#new'),next);
    if(snap&&i===0)await p.screenshot({path:snap});
    await p.keyboard.press('Enter');
  }
  assert.equal(new Set(seen.map(r=>r.id)).size,count);
  if(count===6){
    for(const kind of ['day','time','place'])assert.equal(seen.filter(r=>r.kind===kind).length,2);
    assert.equal(sides.filter(s=>s===1).length,3);
  }
  assert.equal(await visible(p,'#result'),true);
  assert.equal(await e(p,'#score'),`${count-missAt.length} af ${count}`);
  return seen;
}
try{
  browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',
    headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
  await group('desktop HTTP, all 24 pairs, hint, first-answer lock, missed-only replay and exhaustion',url+target,1440,async p=>{
    await fit(p);
    await start(p);
    await p.click('#hint');
    assert.equal(await visible(p,'#hint-note'),true);
    assert.equal(await e(p,'#hint',el=>el.getAttribute('aria-expanded')),'true');
    assert.equal(await visible(p,'#next'),false);
    await p.click('#hint');
    const first=await play(p,6,[0,3]);
    await start(p,'#misses');
    const repaired=await play(p,2);
    assert.deepEqual(repaired.map(x=>x.id).sort(),[first[0].id,first[3].id].sort());
    assert.match(await e(p,'#first-score'),/4 af 6/);
    assert.equal(await visible(p,'#misses'),false);
    const seen=[...first];
    for(let i=0;i<3;i++){await start(p,'#replay');seen.push(...await play(p,6));}
    assert.equal(new Set(seen.map(r=>r.id)).size,24);
    assert.equal(await e(p,'#replay'),'Start forfra');
    await start(p,'#replay');
    assert.equal(await e(p,'#counter'),'1 / 6');
  },undefined,false,false);
  await group('360px dark under a URL prefix, 44px targets, visible feedback and reduced motion',url+'/preview'+target,360,async p=>{
    await fit(p);
    assert.equal(await p.evaluate(()=>Sjovt.theme.get()),'dark');
    assert.equal(await p.evaluate(()=>Sjovt.reduced()),true);
    await start(p);
    await fit(p);
    assert.equal(await p.evaluate(()=>document.getElementById('question').compareDocumentPosition(document.getElementById('old'))===Node.DOCUMENT_POSITION_FOLLOWING),true);
    if(process.env.BJ_SNAPSHOT)await p.screenshot({path:process.env.BJ_SNAPSHOT+'-play.png'});
    await play(p,6,[0],process.env.BJ_SNAPSHOT?process.env.BJ_SNAPSHOT+'-feedback.png':undefined);
    await fit(p);
  },undefined,true);
  await group('390px file:// real keyboard start, choice, advance, theme and menu',file,390,async p=>{
    await fit(p);
    assert.equal(await p.evaluate(()=>Sjovt.theme.get()),'light');
    await p.click('#sd-theme-btn');
    assert.equal(await p.evaluate(()=>Sjovt.theme.get()),'dark');
    await p.focus('#start');await p.keyboard.press('Enter');
    assert.equal(await focused(p),'question');
    await p.keyboard.press('Tab');
    assert.ok(await p.evaluate(()=>document.activeElement.matches('.bj-choice')));
    await p.keyboard.press('Space');
    assert.equal(await focused(p),'next');
    await p.keyboard.press('Enter');
    assert.equal(await focused(p),'question');
    assert.equal(await e(p,'#counter'),'2 / 6');
    await p.click('#back');
    assert.equal(await focused(p),'intro-title');
  });
  await group('malformed data uses the error state without crashing',url+target,360,async p=>{
    assert.equal(await visible(p,'#error'),true);
    assert.equal(await visible(p,'#start'),false);
    assert.equal(await focused(p),'error-title');
    assert.equal(await e(p,'#error a',el=>el.getAttribute('href')),'../index.html');
  },()=>Object.defineProperty(window,'BESKEDJAGTEN_DATA',{get:()=>[],set(){}}));
  await group('blocked browser storage permits a full round',url+target,390,async p=>{
    await start(p);
    await play(p,6);
  },()=>Object.defineProperty(window,'localStorage',{get(){throw Error('Storage off');}}));
  if(process.env.BJ_PORTABLE)await group('downloadable HTML needs no network and plays on a phone viewport',
    pathToFileURL(process.env.BJ_PORTABLE).href,390,async p=>{
      await fit(p);
      await start(p);
      await fit(p);
      await play(p,6);
    });
  console.log(`All ${passes} browser groups passed`);
} finally { await browser?.close(); server.close(); }
