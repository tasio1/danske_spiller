import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import puppeteer from 'puppeteer-core';

const root=resolve('dist');
const current=await fs.readFile(resolve(root,'faste-makkerpar/index.html'),'utf8');
// The 5c20b11 page predates the head LearningResource block.
const old=current.replace(/<script type="application\/ld\+json">\r?\n[\s\S]*?\r?\n<\/script>\r?\n/,'')
 .replace(' data-sd-locale-pilot','')
 .replace('<script defer src="locale.js"></script>','')
 .replace('<div id="locale-picker"></div>','')
 .replace('<p id="utterance" lang="da">','<p id="utterance">');
assert.equal(createHash('sha256').update(old).digest('hex'),'fe0f4180a63d0d2554671e8bcbf9bf2d84a3b4c528d721ebfc0502bbe0c43a4b','Must reproduce exact 5c20b11 cached HTML bytes');
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{
 try{
  let u=new URL(req.url,'http://127.0.0.1'),pathname=u.pathname;
  if(u.searchParams.get('cached')==='old'&&pathname==='/faste-makkerpar/index.html'){
   res.writeHead(200,{'Content-Type':mime['.html']});res.end(old);return;
  }
  if(pathname.endsWith('/'))pathname+='index.html';
  const file=resolve(root,'.'+decodeURIComponent(pathname));if(!file.startsWith(root+sep))throw Error('path');
  res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(await fs.readFile(file));
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
try {
 for(const [width,locale] of [[360,'uk'],[1440,'da'],[390,'en']]){
  const ctx=await browser.createBrowserContext();const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.setViewport({width,height:844,isMobile:width<500,hasTouch:width<500});
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.evaluateOnNewDocument(value=>{try{localStorage.setItem('sd.locale.v1',value);}catch{}},locale);
  await p.goto(origin+'/faste-makkerpar/index.html?cached=old',{waitUntil:'networkidle0'});
  await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
  assert.deepEqual(errors,[],'Cached HTML must not crash loading new JS');
  assert.equal(await p.$eval('#rounds',e=>e.children.length),3);
  assert.equal(await p.$eval('html',e=>e.lang),'da');
  await p.click('#rounds button');
  const choices=await p.$$eval('#choices button',es=>es.map(e=>e.textContent));
  assert.equal(choices.length,3);const correct=choices.indexOf('børste');assert.notEqual(correct,-1);
  await p.click('#choices button:nth-child('+(correct+1)+')');
  assert.match(await p.$eval('#feedback',e=>e.textContent),/^Rigtigt!/);
  await p.click('#next');assert.match(await p.$eval('#counter',e=>e.textContent),/2 af 6/);
  assert.equal(await p.$eval('#sd-drawer select',e=>e.value),locale);
  if(locale!=='da')assert.equal(await p.$eval('#sd-drawer .sd-locale-notice',e=>e.hidden),false);
  assert.deepEqual(errors,[]);await ctx.close();
 }
 console.log('PASS exact 5c20b11 old HTML + new JS/CSS/data, all three stored locales and mobile/desktop, Danish grading and no exceptions');
}finally{await browser.close();await new Promise(r=>server.close(r));}
