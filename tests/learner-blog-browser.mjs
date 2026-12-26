// Actual static release browser check for 40 multilingual learner articles and four archives.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'node:http';
import { launch } from './lib/harness.mjs';
import { legacySlugs, assertLocalAnswer, inspectLegacy } from './lib/approved-article-browser.mjs';
const root=path.resolve(process.env.DIST || 'dist');
const fixture=JSON.parse(await fs.readFile(new URL('./fixtures/learner-article-assessment.json',import.meta.url),'utf8'));
const langs=['da','en','uk','pl'];
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
 try {
  let route=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/preview(?=\/)/,'');
  if(route.endsWith('/'))route+='index.html';
  const file=path.resolve(root,'.'+route);
  if(!file.startsWith(root+path.sep))throw Error('outside dist');
  const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(data);
 } catch { if(!res.headersSent)res.writeHead(404);res.end('Not found'); }
});
await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).on('error',reject));
const origin='http://127.0.0.1:'+server.address().port;
const pathFor=(lang,slug='',prefix='/preview/')=>prefix+(lang==='en'?'blog/':lang+'/blog/')+(slug?slug+'/':'')+'index.html';
const browser=await launch();
let total=0;
async function go(page,route) {
 const response=await page.goto(origin+route,{waitUntil:'load',timeout:15000});
 assert.equal(response.status(),200,route);
 assert.ok(await page.title(),route+' title');
}
async function inspect(page,lang,i) {
 assert.equal(await page.$eval('html',e=>e.lang),lang);
 assert.equal((await page.$$('h1')).length,1);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'horizontal overflow');
 assert.deepEqual(await page.$$eval('.learner-question',es=>es.map(e=>({text:e.textContent,lang:e.lang}))),fixture.questions[i].map(text=>({text,lang:'da'})));
 assert.deepEqual(await page.$$eval('.learner-examples li',es=>es.map(e=>({text:e.textContent,lang:e.lang}))),fixture.examples[i].map(text=>({text,lang:'da'})));
 assert.equal(await page.$eval('.learner-answers',e=>e.open),false);
 const summary=await page.$('.learner-answers summary');assert.ok(summary);
 await summary.focus();await page.keyboard.press('Enter');
 assert.equal(await page.$eval('.learner-answers',e=>e.open),true,'keyboard opens answer');
 assert.ok(await page.$eval('.learner-local-answer',e=>e.getClientRects().length>0));
 await assertLocalAnswer(page,lang,fixture.slugs[i]);
 const key=await page.$eval('.learner-original-answer',e=>e.textContent);
 assert.equal(key,fixture.answers[i].replaceAll('**',''));
 await summary.focus();await page.keyboard.press('Space');assert.equal(await page.$eval('.learner-answers',e=>e.open),false,'keyboard closes answer');
 assert.equal(await page.$eval('.learner-cta a',e=>new URL(e.href).pathname),'/preview/'+fixture.games[i]+'/index.html');
 assert.deepEqual(await page.$$eval('.blog-languages a',es=>es.map(e=>[e.lang,e.hreflang,e.getAttribute('aria-current')])),langs.map(l=>[l,l,l===lang?'page':null]));
 assert.ok(await page.$$eval('.blog-languages a',es=>es.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44})));
}
async function withPage(width,theme,fn,js=true,blocked=false) {
 const context=await browser.createBrowserContext();const page=await context.newPage();const issues=[];
 try{
  await page.setViewport({width,height:width<500?844:900,isMobile:width<500,hasTouch:width<500});
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]);
  await page.setJavaScriptEnabled(js);
  if(blocked)await page.evaluateOnNewDocument(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('storage blocked')}});});
  await page.setRequestInterception(true);
  page.on('request',req=>void(req.url().startsWith(origin+'/')||/^(data|blob):/.test(req.url())?req.continue():req.abort()).catch(()=>{}));
  page.on('pageerror',err=>issues.push(err.message));
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)issues.push(r.status()+' '+r.url());});
  await fn(page);assert.deepEqual(issues,[],'page errors or missing local assets');total++;
 }finally{await context.close();}
}
try {
 for(const [width,theme] of [[390,'light'],[1440,'dark']]){
  for(const lang of langs){
   await withPage(width,theme,async page=>{
    await go(page,pathFor(lang));
    assert.equal(await page.$eval('html',e=>e.lang),lang);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
    const links=await page.$$eval('.post-card',es=>es.map(e=>new URL(e.href).pathname));
    assert.equal(links.length,15);
    for(const [i,slug] of fixture.slugs.entries()){
     assert.ok(links.includes(pathFor(lang,slug)));
     await go(page,pathFor(lang,slug));await inspect(page,lang,i);
    }
    // Five legacy articles: archive link, interactive quizzes (wrong answers at 1440 px).
    for(const [i,slug] of legacySlugs.entries()){
     assert.ok(links.includes(pathFor(lang,slug)),lang+' legacy archive link '+slug);
     await go(page,pathFor(lang,slug));await inspectLegacy(page,lang,i,{wrong:width===1440});
    }
    // Same-slug locale switch from the last legacy article, then back to a regular article.
    const legacyDest=langs[(langs.indexOf(lang)+1)%langs.length];
    const legacyClick=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+legacyDest+'"]');await legacyClick;
    assert.equal(new URL(page.url()).pathname,pathFor(legacyDest,legacySlugs[4]));
    assert.equal(await page.evaluate(()=>localStorage.getItem('sd.locale.v1')),legacyDest);
    await go(page,pathFor(lang,fixture.slugs[9]));
    // Same locale article/archives remain crawlable and switch to the exact same topic.
    const dest=langs[(langs.indexOf(lang)+1)%langs.length];
    const click=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+dest+'"]');await click;
    assert.equal(new URL(page.url()).pathname,pathFor(dest,fixture.slugs[9]));
    assert.equal(await page.evaluate(()=>localStorage.getItem('sd.locale.v1')),dest);
    assert.equal(await page.$eval('html',e=>e.lang),dest);
    await page.click('.sd-menu-btn');
    assert.equal(await page.$eval('.sd-drawer-section:last-child a',e=>new URL(e.href).pathname),pathFor(dest));
    await page.keyboard.press('Escape');
   });
   console.log('PASS',width,theme,lang,'archive, 10 regular + 5 legacy articles, keyboard, quizzes and locale/drawer');
  }
 }
 // Smallest supported size; real no-JS link/answer flow and blocked storage.
 for(const lang of langs){
  await withPage(360,'dark',async page=>{
   await go(page,pathFor(lang,fixture.slugs[9]));
   await inspect(page,lang,9);
  },false);
  await withPage(360,'dark',async page=>{
   await go(page,pathFor(lang,legacySlugs[0]));
   await inspectLegacy(page,lang,0,{js:false});
  },false);
  await withPage(360,'light',async page=>{
   await go(page,pathFor(lang,fixture.slugs[3]));
   await inspect(page,lang,3);
   const target=langs[(langs.indexOf(lang)+1)%langs.length];
   const loaded=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+target+'"]');await loaded;
   assert.equal(new URL(page.url()).pathname,pathFor(target,fixture.slugs[3]));
  },true,true);
 }
 // Test locale-selected homepage and game drawer entry point. Article CTA passes explicit chosen locale.
 await withPage(390,'light',async page=>{
  await go(page,'/preview/index.html');
  for(const lang of langs){
   await page.evaluate(l=>window.Sjovt.locale.set(l),lang);
   assert.equal(await page.$eval('[data-learner-blog]',e=>new URL(e.href).pathname),pathFor(lang));
   assert.equal(await page.$eval('[data-learner-blog]',e=>e.lang),lang);
   assert.equal(await page.$eval('.sd-panel--hl a[href="en/index.html"]',e=>e.lang),lang==='da'?'en':lang);
   assert.equal(await page.$eval('.sd-drawer-section:last-child a:last-child',e=>e.hreflang),'en');
   assert.equal(await page.$eval('.sd-drawer-section:last-child a',e=>new URL(e.href).pathname),pathFor(lang));
  }
  await go(page,pathFor('uk',fixture.slugs[0]));
  const navigated=page.waitForNavigation({waitUntil:'load'});await page.click('.learner-cta a');await navigated;
  assert.equal(new URL(page.url()).pathname,'/preview/tal-og-tid/index.html');
  assert.equal(await page.evaluate(()=>window.Sjovt.locale.get()),'uk');
  assert.equal(await page.$eval('.sd-drawer-section:last-child a',e=>new URL(e.href).pathname),pathFor('uk'));
 });
 await withPage(390,'light',async page=>{
  await go(page,'/preview/index.html');
  assert.equal(await page.$eval('[data-learner-blog]',e=>new URL(e.href).pathname),pathFor('da'));
  assert.equal((await page.$$('.home-blog-locales a')).length,4);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1));
 },false);
 console.log('PASS',total,'browser scenarios, 120 article visits, 80 regular native reveals, 120 interactive legacy quiz checks, 4 locale archives, smallest viewport, blocked storage and no-JS');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
