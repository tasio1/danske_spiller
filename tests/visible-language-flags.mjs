import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import vm from 'node:vm';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const home=await fs.readFile(resolve(root,'index.html'),'utf8');
const box={window:{}};vm.runInNewContext(await fs.readFile(resolve(root,'shared/home-locale.js'),'utf8'),box);
const catalog=JSON.parse(JSON.stringify(box.window.SjovtHomeLocale));
const urls=[...home.matchAll(/url: "([^"]+)"/g)].map(m=>m[1]);assert.equal(urls.length,25);
for(const code of ['en','uk','pl'])assert.deepEqual(Object.keys(catalog[code].descriptions).sort(),urls.slice().sort());
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{
 try{let pathname=new URL(req.url,'http://127.0.0.1').pathname;if(pathname.endsWith('/'))pathname+='index.html';const file=resolve(root,'.'+decodeURIComponent(pathname));if(!file.startsWith(root+sep))throw Error('path');const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(bytes);}catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const codes=['da','uk','en','pl'];let checks=0;
const read=(p,s)=>p.$eval(s,e=>e.textContent.trim());
const selected=p=>p.$eval('.sd-flags-wide [aria-pressed=true]',e=>e.dataset.locale);
async function visible(p,s){return p.$eval(s,e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.top>=0&&r.left>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5;});}
async function inspectFlags(p,width){
 assert.ok(await visible(p,width<761?'.sd-flag-trigger':'.sd-flags-wide [aria-pressed=true]'));
 assert.ok(await p.$eval('.sd-flags',e=>e.getBoundingClientRect().left>innerWidth/2));
 if(width<761){
  await p.click('.sd-flag-trigger');
  for(const code of codes)assert.ok(await visible(p,'.sd-flags-panel [data-locale="'+code+'"]'));
  await p.keyboard.press('Escape');
 }else for(const code of codes)assert.ok(await visible(p,'.sd-flags-wide [data-locale="'+code+'"]'));
 assert.deepEqual(await p.$$eval('.sd-flags-wide button',bs=>bs.map(b=>[b.dataset.locale,b.lang,b.getAttribute('aria-label'),Boolean(b.querySelector('svg')),b.querySelector('.sd-flag-art').getAttribute('aria-hidden')])),[['da','da','Dansk',true,'true'],['uk','uk','Українська',true,'true'],['en','en','English',true,'true'],['pl','pl','Polski',true,'true']]);
 assert.equal(await p.$$eval('.sd-flags-wide [aria-pressed=true]',a=>a.length),1);
}
async function select(p,width,code,keyboard=false){
 if(width<761){const trigger='.sd-flag-trigger';await p.focus(trigger);if(keyboard)await p.keyboard.press('Enter');else await p.click(trigger);assert.ok(await p.$eval('.sd-flags-compact',e=>e.open));const option='.sd-flags-panel [data-locale="'+code+'"]';if(keyboard){await p.focus(option);await p.keyboard.press('Enter');}else await p.click(option);assert.equal(await p.$eval('.sd-flags-compact',e=>e.open),false);}
 else{const option='.sd-flags-wide [data-locale="'+code+'"]';if(keyboard){await p.focus(option);await p.keyboard.press('Enter');}else await p.click(option);}
 assert.equal(await selected(p),code);assert.equal(await p.$eval('.sd-flags-panel [aria-pressed=true]',e=>e.dataset.locale),code);assert.equal(await p.$eval('#sd-drawer select',e=>e.value),code);checks++;
}
async function go(p,path){await p.goto(origin+path,{waitUntil:'networkidle0'});await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));}
try{
 await fs.mkdir('test-output',{recursive:true});
 for(const width of [360,390,1440])for(const mode of ['light','dark']){
  const ctx=await browser.createBrowserContext();const p=await ctx.newPage(),errors=[],external=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin))external.push(r.url());});
  await p.setViewport({width,height:844,isMobile:width<500,hasTouch:width<500});
  await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:mode},{name:'prefers-reduced-motion',value:'reduce'}]);
  await go(p,'/');assert.equal(await selected(p),'da');assert.equal(await read(p,'#spil h2'),'Vælg en spiltype');await inspectFlags(p,width);
  const original=await p.$$eval('#games .card',cards=>cards.map(c=>[c.getAttribute('href'),c.querySelector('h3').textContent]));
  for(const code of ['uk','en','pl','da']){
   await select(p,width,code,true);
   const desc=code==='da'?'Vælg en spiltype':catalog[code].gameType;
   assert.equal(await read(p,'#spil h2'),desc);const displayed=await p.$$eval('#games .card',cards=>cards.map(c=>[c.getAttribute('href'),c.querySelector('h3').textContent,c.querySelector('h3').lang]));
   assert.deepEqual(displayed.map(x=>x[0]),original.map(x=>x[0]));
   if(code==='da')assert.deepEqual(displayed.map(x=>x.slice(0,2)),original);
   else assert.ok(displayed.every((x,i)=>x[2]===code&&x[1]!==original[i][1]),'25 titles localized for '+code);
   await p.click('.sd-menu-btn');
   const drawerTitles=await p.$$eval('.sd-drawer-section:first-of-type a',as=>as.map(a=>[a.textContent,a.lang]));
   assert.equal(drawerTitles.length,25);assert.ok(drawerTitles.every(x=>x[1]===code));
   await p.click('.sd-drawer-close');
   const labels=await p.$$eval('#games .sd-card-support',es=>es.map(e=>e.textContent));
   if(code==='da')assert.equal(labels.length,0);else{assert.equal(await read(p,'.hero-text p'),catalog[code].heroText);assert.equal(labels.filter(x=>x===catalog[code].legacy).length,0);assert.equal(labels.filter(x=>x===catalog[code].pilot).length,25);assert.equal(await read(p,'#games .card:first-child .desc'),catalog[code].descriptions[urls[0]]);assert.equal(await read(p,'#games .card:first-child .tags .sd-badge'),catalog[code].types.Vendinger||catalog[code].types['Vendinger']);}
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await select(p,width,'uk');await p.screenshot({path:'test-output/flags-home-uk-'+width+'-'+mode+'.png'});
  // The actual card link must retain the saved support locale on navigation.
  await Promise.all([p.waitForNavigation({waitUntil:'networkidle0'}),p.click('#games a[href="./faste-makkerpar/index.html"]')]);
  await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));assert.equal(await selected(p),'uk');assert.match(await read(p,'#intro-title'),/Слова/);
  await inspectFlags(p,width);assert.equal(await p.$$('#locale-picker select').then(x=>x.length),0,'Inline duplicate selector should be replaced by notice');
  for(const control of ['#sd-theme-btn','#sd-sound-btn','.sd-menu-btn','.sd-bar-home'])assert.ok(await visible(p,control),control+' remains visible');
  await p.click('#rounds button');const sentence=await read(p,'#utterance'),choices=await p.$$eval('#choices button',es=>es.map(e=>e.textContent));assert.ok(choices.includes('børste'));
  await select(p,width,'en');assert.equal(await read(p,'#utterance'),sentence);assert.deepEqual(await p.$$eval('#choices button',es=>es.map(e=>e.textContent)),choices);
  const correct=choices.indexOf('børste');await p.click('#choices button:nth-child('+(correct+1)+')');
  await select(p,width,'uk');assert.match(await read(p,'#feedback'),/Зуби чистять зубною щіткою/);assert.ok(await p.$$eval('#choices button',es=>es.every(e=>e.getAttribute('aria-disabled')==='true')));
  await p.screenshot({path:'test-output/flags-pilot-uk-'+width+'-'+mode+'.png'});
  await p.click('#next');await select(p,width,'da');assert.match(await read(p,'#counter'),/2 af 6/);
  await p.reload({waitUntil:'networkidle0'});assert.equal(await selected(p),'da');await select(p,width,'en');await go(p,'/');assert.equal(await selected(p),'en');assert.equal(await read(p,'#spil h2'),catalog.en.gameType);
  await go(p,'/falske-venner/index.html');await inspectFlags(p,width);await select(p,width,'uk');await p.click('.sd-menu-btn');assert.match(await read(p,'#sd-drawer .sd-locale-notice'),/Завдання данською/);await p.click('.sd-drawer-close');
  assert.equal(await p.$eval('html',e=>e.lang),'da');assert.deepEqual(errors,[]);assert.deepEqual(external,[]);await ctx.close();
 }
 // Stale styles: exact former CSS bytes minus only the new appended flag rules.
 const css=await fs.readFile(resolve(root,'shared/sjovt.css'),'utf8');const start=css.indexOf('\n/* Visible support language flags:');assert.ok(start>0);
 const oldCss=css.slice(0,start);
 const ctx=await browser.createBrowserContext();const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
 await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith('/shared/sjovt.css')?r.respond({status:200,contentType:'text/css',body:oldCss}):r.continue());
 await go(p,'/faste-makkerpar/index.html');assert.equal((await p.$$('.sd-flags')).length,0);assert.equal((await p.$$('#locale-picker select')).length,1);await p.select('#locale-picker select','uk');assert.match(await read(p,'#intro-title'),/Слова/);assert.deepEqual(errors,[]);await ctx.close();
 // No JavaScript: canonical static Danish cards and links still available.
 const nojs=await browser.newPage();await nojs.setJavaScriptEnabled(false);await nojs.goto(origin+'/',{waitUntil:'load'});assert.equal((await nojs.$$('#games .card')).length,25);assert.equal(await read(nojs,'#spil h2'),'Vælg en spiltype');await nojs.close();
 console.log('PASS '+checks+' visible flag language switches, 6 viewport/theme combinations, 25 catalogue descriptions/availability links, keyboard states, homepage↔pilot persistence, Danish answer integrity, fully localized notice, stale CSS/native fallback, no-JS static homepage');
}finally{await browser.close();await new Promise(r=>server.close(r));}
