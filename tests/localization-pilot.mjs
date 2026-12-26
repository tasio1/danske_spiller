import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import vm from 'node:vm';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const readData=async p=>{const box={window:{}};vm.runInNewContext(await fs.readFile(resolve(root,p),'utf8'),box);return JSON.parse(JSON.stringify(box.window));};
const rounds=(await readData('faste-makkerpar/data.js')).MAKKER_DATA.rounds;
const catalog=(await readData('faste-makkerpar/locale.js')).MakkerLocale;
const keys=Object.keys(catalog.da).sort();
assert.deepEqual(Object.keys(catalog.en).sort(),keys);assert.deepEqual(Object.keys(catalog.uk).sort(),keys);
const ids=rounds.flatMap(r=>r.items.map(q=>q.id)).sort();
for(const code of ['en','uk'])assert.deepEqual(Object.keys(catalog.explanations[code]).sort(),ids);
assert.ok(catalog.uk.title.includes('Слова'));assert.ok(catalog.explanations.uk.H1.includes('щіткою'));
assert.equal(catalog.explanations.uk.A2,'Повідомляють когось, коли цій людині потрібно отримати інформацію.');
assert.equal(catalog.uk.retry,'Опрацювати помилки');
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{
 try{let pathname=new URL(req.url,'http://127.0.0.1').pathname;if(pathname.endsWith('/'))pathname+='index.html';const file=resolve(root,'.'+decodeURIComponent(pathname));if(!file.startsWith(root+sep))throw Error('path');res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(await fs.readFile(file));}catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const codes=['da','uk','en'];let checks=0;
const selector='.sd-flags';
const selected=p=>p.$eval('.sd-flags-wide [aria-pressed=true]',e=>e.dataset.locale);
const flagPicker=p=>p.evaluate(()=>getComputedStyle(document.querySelector('.sd-flags-compact')).display!=='none'?'.sd-flag-trigger':'.sd-flags-wide [aria-pressed=true]');
const txt=(p,s)=>p.$eval(s,e=>e.textContent);
const change=async(p,id)=>{
 if(await selected(p)!==id){
  if(await flagPicker(p)==='.sd-flag-trigger'){
   await p.click('.sd-flag-trigger');await p.click('.sd-flags-panel [data-locale="'+id+'"]');
  }else await p.click('.sd-flags-wide [data-locale="'+id+'"]');
 }
 assert.equal(await selected(p),id);assert.equal(await p.$eval('.sd-flags-panel [aria-pressed=true]',e=>e.dataset.locale),id);
};
const choices=p=>p.$$eval('#choices button',es=>es.map(e=>({text:e.textContent,lang:e.lang,disabled:e.getAttribute('aria-disabled')})));
async function setup(ctx,width,blocked=false,missing=false){
 const p=await ctx.newPage(),errors=[],remote=[];
 await p.setViewport({width,height:844,isMobile:width<500,hasTouch:width<500});
 await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
 if(blocked)await p.evaluateOnNewDocument(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});});
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(origin))remote.push(r.url());});
 if(missing){await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith('/locale.js')?r.abort():r.continue());}
 await p.goto(origin+'/faste-makkerpar/index.html',{waitUntil:'networkidle0'});
 await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
 return {p,errors,remote};
}
try{
 await fs.mkdir('test-output',{recursive:true});
 for(const width of [360,390,1440]){
  const ctx=await browser.createBrowserContext();const {p,errors,remote}=await setup(ctx,width);
  assert.equal(await p.$eval('html',e=>e.lang),'da');assert.equal(await selected(p),'da');
  for(const initial of codes){
   for(const [ri,r] of rounds.entries()){
    await change(p,initial);assert.equal(await txt(p,'#intro-title'),catalog[initial].title);
    await p.click('#rounds button:nth-child('+(ri+1)+')');
    let misses=0;
    for(const [qi,q] of r.items.entries()){
     const before=await choices(p),sentence=await txt(p,'#utterance');
     assert.equal(sentence,q.sentence);assert.deepEqual(before.map(x=>x.text).sort(),[q.correct,q.wrong1,q.wrong2].sort());assert.ok(before.every(x=>x.lang==='da'&&x.disabled===null));assert.equal(await txt(p,'#feedback'),'');
     for(const code of codes){await change(p,code);assert.deepEqual(await choices(p),before);assert.equal(await txt(p,'#utterance'),sentence);assert.equal(await txt(p,'#feedback'),'');assert.equal(await p.$eval('#counter',e=>e.lang),code);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
     const wrong=qi===2;if(wrong)misses++;
     const target=before.findIndex(x=>wrong?x.text!==q.correct:x.text===q.correct);
     await p.click('#choices button:nth-child('+(target+1)+')');
     for(const code of codes){
      await change(p,code);const feedback=await txt(p,'#feedback');assert.ok(feedback.startsWith(catalog[code][wrong?'wrong':'right']));assert.ok(feedback.includes(q.complete)&&feedback.includes(q.chunk));const why=code==='da'?q.explanation:catalog.explanations[code][q.id];assert.ok(feedback.includes(why));assert.equal(await p.$eval('#feedback p:last-child',e=>e.lang),code);assert.deepEqual((await choices(p)).map(x=>x.text),before.map(x=>x.text));assert.ok((await choices(p)).every(x=>x.disabled==='true'));
      assert.ok(await p.evaluate(()=>{const sel=document.querySelector(getComputedStyle(document.querySelector('.sd-flags-compact')).display!=='none'?'.sd-flag-trigger':'.sd-flags-wide [aria-pressed=true]').getBoundingClientRect();return document.documentElement.scrollWidth<=innerWidth&&sel.height>=44&&sel.width>=44;}));
      checks++;
     }
     if(initial==='uk'&&ri===0&&qi===0){await change(p,'uk');await p.screenshot({path:'test-output/localization-uk-'+width+'.png'});}
     await p.click('#next');
    }
    for(const code of codes){await change(p,code);assert.equal(await txt(p,'#score'),catalog[code].score.replace('{n}',String(6-misses)).replace('{total}','6'));}
    await p.click('#retry');assert.equal(await txt(p,'#utterance'),r.items[2].sentence);await p.click('#back');
   }
  }
  await change(p,'uk');await p.reload({waitUntil:'networkidle0'});assert.equal(await selected(p),'uk');
  await p.goto(origin+'/',{waitUntil:'networkidle0'});assert.equal(await p.$eval('#sd-drawer select',e=>e.value),'uk');assert.match(await txt(p,'#sd-drawer .sd-locale-notice'),/Faste makkerpar/);
  assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);await ctx.close();
 }
 for(const config of [{blocked:true},{missing:true}]){
  const ctx=await browser.createBrowserContext();const {p,errors}=await setup(ctx,390,!!config.blocked,!!config.missing);await change(p,'uk');await p.click('#rounds button');assert.equal(await txt(p,'#utterance'),rounds[0].items[0].sentence);await p.click('#choices button');assert.ok((await txt(p,'#feedback')).includes(rounds[0].items[0].complete));if(config.missing)assert.equal(await p.$eval('#feedback p:last-child',e=>e.lang),'da');assert.deepEqual(errors,[]);await ctx.close();
 }
 console.log('PASS '+checks+' locale/answer checks, all 18 items, 3 locales and viewports; switch preserves score/order/lock/replay, storage fallback and Danish language tags');
}finally{await browser.close();await new Promise(r=>server.close(r));}
