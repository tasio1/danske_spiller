import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const puppeteer=process.env.PUPPETEER_PATH?require(process.env.PUPPETEER_PATH):require('puppeteer-core');
const root=resolve(process.env.SITE_ROOT||'dist');
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{try{
 let p=new URL(req.url,'http://127.0.0.1').pathname;if(p.endsWith('/'))p+='index.html';
 const file=resolve(root,'.'+decodeURIComponent(p));if(!file.startsWith(root+sep))throw Error('path');
 res.setHeader('content-type',mime[extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));
}catch{res.statusCode=404;res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const txt=(p,s)=>p.$eval(s,e=>e.textContent.trim());
async function select(p,code,width){
 if(width<761){await p.focus('.sd-flag-trigger');await p.keyboard.press('Enter');const target='.sd-flags-panel [data-locale="'+code+'"]';await p.waitForSelector(target,{visible:true});await p.focus(target);await p.keyboard.press('Enter');}
 else {await p.focus('.sd-flags-wide [data-locale="'+code+'"]');await p.keyboard.press('Enter');}
 assert.equal(await p.evaluate(()=>Sjovt.locale.get()),code);
}
let n=0;
try{
 for(const width of [360,390,1440])for(const theme of ['light','dark']){
   const p=await browser.newPage();await p.setViewport({width,height:900,isMobile:width<761,hasTouch:width<761});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(origin+'/konjunktioner/konjunktioner.html',{waitUntil:'networkidle0'});
   await p.waitForSelector('.sd-flags');
   await select(p,'uk',width);
   assert.match(await txt(p,'#startScreen h2'),/Сполучники/);
   assert.equal(await txt(p,'.xpm-btn-t'),'ПОЯСНЕННЯ');
   await p.click('#startBtn');
   const original=await p.evaluate(()=>({sentence:current.text,options:[...document.querySelectorAll('.candy')].map(e=>e.textContent),answer:current.answer,score,lives,idx}));
   await select(p,'en',width);assert.equal(await txt(p,'h1'),'Conjunction Crush');
   assert.deepEqual(await p.evaluate(()=>({sentence:current.text,options:[...document.querySelectorAll('.candy')].map(e=>e.textContent),answer:current.answer,score,lives,idx})),original);
   await p.evaluate(()=>[...document.querySelectorAll('.candy')].find(e=>e.textContent!==current.answer).click());
   await p.waitForSelector('#rule.show');
   assert.match(await txt(p,'#ruleHead'),/Correct answer/);
   assert.match(await txt(p,'#ruleBody'),/word order/);
   const locked=await p.evaluate(()=>({score,lives,idx,answered,options:[...document.querySelectorAll('.candy')].map(e=>[e.textContent,e.disabled,e.className]),answer:current.answer}));
   await select(p,'uk',width);assert.match(await txt(p,'#ruleHead'),/Правильна відповідь/);
   assert.match(await txt(p,'#ruleBody'),/Порядок слів/);
   assert.deepEqual(await p.evaluate(()=>({score,lives,idx,answered,options:[...document.querySelectorAll('.candy')].map(e=>[e.textContent,e.disabled,e.className]),answer:current.answer})),locked);
   await p.click('.xpm-btn');await p.waitForSelector('.xpm-panel');
   assert.equal(await txt(p,'.xpm-close'),'Закрити');
   assert.match(await txt(p,'.xp-step'),/Наступний крок/);
   const title=await txt(p,'.xpm-title');assert.ok(title);
   await p.evaluate(()=>Sjovt.locale.set('en'));
   assert.equal(await txt(p,'.xpm-close'),'Close');
   assert.match(await txt(p,'.xp-step'),/Next step/);
   await p.click('.xpm-close');
   assert.deepEqual(await p.evaluate(()=>({score,lives,idx,answered,options:[...document.querySelectorAll('.candy')].map(e=>[e.textContent,e.disabled,e.className]),answer:current.answer})),locked);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
   assert.deepEqual(errors,[]);
   if(width===390&&theme==='dark'){await fs.mkdir('test-output',{recursive:true});await p.screenshot({path:'test-output/conjunction-localized-390.png'});}
   n++;await p.close();
 }
 console.log('PASS',n,'mobile/desktop × light/dark cases; mid-question switch, feedback lock, modal controls and score/answer invariance');
}finally{await browser.close();await new Promise(r=>server.close(r));}
