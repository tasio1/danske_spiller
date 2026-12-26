// Browser verification of four approved public learner guides on actual release artifact.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'node:http';
import { launch } from './lib/harness.mjs';
const root=path.resolve(process.env.DIST || 'dist');
const fixture=JSON.parse(await fs.readFile(new URL('./fixtures/learner-wiki.json',import.meta.url),'utf8'));
const langs=['da','en','uk','pl'];
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
 try{
  let route=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/preview(?=\/)/,'');
  if(route.endsWith('/'))route+='index.html';
  const file=path.resolve(root,'.'+route);if(!file.startsWith(root+path.sep))throw Error('outside dist');
  const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(data);
 }catch{if(!res.headersSent)res.writeHead(404);res.end('Not found');}
});
await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).on('error',reject));
const origin='http://127.0.0.1:'+server.address().port;
const wiki=(l,prefix='/preview/')=>prefix+(l==='da'?'wiki/':l+'/wiki/')+'index.html';
const blog=(l,prefix='/preview/')=>prefix+(l==='en'?'blog/':l+'/blog/')+'index.html';
const browser=await launch();let total=0;
async function go(page,route){
 const r=await page.goto(origin+route,{waitUntil:'load',timeout:15000});
 assert.equal(r.status(),200,route);assert.ok(await page.title(),route+' title');
}
async function overflow(page){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'horizontal overflow');}
async function inspect(page,lang,prefix){
 assert.equal(await page.$eval('html',e=>e.lang),lang);
 assert.equal(await page.$eval('h1',e=>e.textContent),fixture.titles[lang]);
 assert.equal((await page.$$('h1')).length,1);await overflow(page);
 const games=await page.$$eval('.wiki-game',es=>es.map(e=>({name:e.querySelector('.wiki-game-name').textContent,nameLang:e.querySelector('.wiki-game-name').lang,level:e.dataset.level,link:new URL(e.querySelector('.wiki-game-link').href).pathname,locale:e.querySelector('.wiki-game-link').dataset.blogLocale})));
 assert.deepEqual(games,fixture.games.map(g=>({name:g.name,nameLang:'da',level:g.level,link:prefix+g.link,locale:lang})));
 assert.deepEqual(await page.$$eval('.wiki-jump a',es=>es.map(e=>e.textContent)),['A1','A2','B1','B2']);
 assert.deepEqual(await page.$$eval('.blog-languages a',es=>es.map(e=>[e.lang,e.hreflang,e.getAttribute('aria-current')])),langs.map(l=>[l,l,l===lang?'page':null]));
 assert.ok(await page.$$eval('.blog-languages a,.wiki-jump a,.wiki-game-link',es=>es.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44})));
 assert.ok(await page.$$eval('img',es=>es.every(e=>e.complete&&e.naturalWidth>0)));
 assert.ok(!(await page.$eval('body',e=>e.innerText)).includes('Private editorial appendix'));
}
async function withPage(width,theme,fn,js=true,blocked=false){
 const ctx=await browser.createBrowserContext();const page=await ctx.newPage();const issues=[];
 try{
  await page.setViewport({width,height:width<500?844:900,isMobile:width<500,hasTouch:width<500});
  await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]);
  await page.setJavaScriptEnabled(js);
  if(blocked)await page.evaluateOnNewDocument(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('storage blocked')}});});
  await page.setRequestInterception(true);
  page.on('request',req=>void(req.url().startsWith(origin+'/')||/^(data|blob):/.test(req.url())?req.continue():req.abort()).catch(()=>{}));
  page.on('pageerror',err=>issues.push(err.message));
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)issues.push(r.status()+' '+r.url());});
  await fn(page);assert.deepEqual(issues,[]);total++;
 }finally{await ctx.close();}
}
try{
 for(const [width,theme] of [[360,'light'],[390,'dark'],[1440,'light'],[1440,'dark']]){
  for(const lang of langs){
   await withPage(width,theme,async page=>{
    const prefix=width===390?'/':'/preview/';
    await go(page,wiki(lang,prefix));await inspect(page,lang,prefix);
    // Native keyboard activation may complete before Chromium sends its same-document
    // navigation event to Puppeteer. Arm the navigation waiter before Enter, then
    // require the real DOM fragment and the target heading's settled visible position.
    // No repeat activation: an unfocused link, wrong fragment or obscured heading fails.
    async function jumpTo(id) {
     const href='#'+id,selector='.wiki-jump a[href="'+href+'"]';
     await page.$eval(selector,e=>e.focus());
     assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('href')),href,'focused intended jump link');
     await Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded',timeout:5000}),page.keyboard.press('Enter')]);
     await page.waitForFunction(target=>{
      const heading=document.getElementById(target),bar=document.querySelector('.sd-bar');
      if(!heading||!bar||location.hash!=='#'+target)return false;
      const rect=heading.getBoundingClientRect();
      return rect.top>=bar.getBoundingClientRect().bottom-1&&rect.bottom<=innerHeight+1;
     },{timeout:5000},id);
     assert.equal(new URL(page.url()).hash,href,'jump reaches intended fragment');
     assert.ok(await page.evaluate(target=>{
      const rect=document.getElementById(target).getBoundingClientRect();
      return rect.top>=document.querySelector('.sd-bar').getBoundingClientRect().bottom-1&&rect.bottom<=innerHeight+1;
     },id),'jump heading visible below sticky bar');
    }
    await jumpTo('level-b2');
    await jumpTo('level-a2');
    const dest=langs[(langs.indexOf(lang)+1)%langs.length];
    const clicked=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+dest+'"]');await clicked;
    assert.equal(new URL(page.url()).pathname,wiki(dest,prefix));assert.equal(await page.evaluate(()=>localStorage.getItem('sd.locale.v1')),dest);
    assert.equal(await page.$eval('html',e=>e.lang),dest);
    await page.click('.sd-menu-btn');
    assert.equal(await page.$eval('.sd-drawer [data-sd-learner-wiki]',e=>new URL(e.href).pathname),wiki(dest,prefix));
    await page.keyboard.press('Escape');
   });
  }
  console.log('PASS',width,theme,'all four complete guides, 25 game links, jump, locale and drawer navigation');
 }
 // Native links with disabled JS and denied storage; real game link and preference per language.
 for(const lang of langs){
  await withPage(360,'light',async page=>{
   await go(page,wiki(lang));await inspect(page,lang,'/preview/');
   const dest=langs[(langs.indexOf(lang)+1)%langs.length];const loaded=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+dest+'"]');await loaded;
   assert.equal(new URL(page.url()).pathname,wiki(dest));
  },false);
  await withPage(360,'dark',async page=>{
   await go(page,wiki(lang));await inspect(page,lang,'/preview/');
   const dest=langs[(langs.indexOf(lang)+1)%langs.length];const loaded=page.waitForNavigation({waitUntil:'load'});await page.click('.blog-languages a[lang="'+dest+'"]');await loaded;assert.equal(new URL(page.url()).pathname,wiki(dest));
  },true,true);
  await withPage(390,'light',async page=>{
   await go(page,wiki(lang));const first=fixture.games[0];
   const loaded=page.waitForNavigation({waitUntil:'load'});await page.click('.wiki-game-link');await loaded;
   assert.equal(new URL(page.url()).pathname,'/preview/'+first.link);assert.equal(await page.evaluate(()=>window.Sjovt.locale.get()),lang);
   assert.equal(await page.$eval('.sd-drawer [data-sd-learner-wiki]',e=>new URL(e.href).pathname),wiki(lang));
  });
 }
 // Verify home primary link and drawer affinity for every selected language.
 await withPage(390,'light',async page=>{
  await go(page,'/preview/index.html');
  for(const lang of langs){
   await page.evaluate(l=>window.Sjovt.locale.set(l),lang);
   assert.equal(await page.$eval('[data-learner-wiki]',e=>new URL(e.href).pathname),wiki(lang));assert.equal(await page.$eval('[data-learner-wiki]',e=>e.lang),lang);
   assert.equal(await page.$eval('.sd-drawer [data-sd-learner-wiki]',e=>new URL(e.href).pathname),wiki(lang));
   assert.equal(await page.$eval('[data-learner-blog]',e=>new URL(e.href).pathname),blog(lang));
  }
  for(const g of fixture.games){const r=await fetch(origin+'/preview/'+g.link);assert.equal(r.status,200);}
 });
 await withPage(360,'light',async page=>{await go(page,'/preview/index.html');assert.equal(await page.$eval('[data-learner-wiki]',e=>new URL(e.href).pathname),wiki('da'));await overflow(page);},false);
 // The blog and existing English guide pages' standalone drawer now link to the same guide locale.
 await withPage(390,'dark',async page=>{
  for(const lang of langs){await go(page,blog(lang));assert.equal(await page.$eval('.sd-drawer [data-sd-learner-wiki]',e=>new URL(e.href).pathname),wiki(lang));}
  await go(page,'/preview/en/index.html');assert.equal(await page.$eval('a[href="wiki/index.html"]',e=>new URL(e.href).pathname),wiki('en'));
 });
 console.log('PASS',total,'browser scenarios: all four guides, 100 game entries, 360/390/1440 light/dark, keyboard, storage fallback and no-JS');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
