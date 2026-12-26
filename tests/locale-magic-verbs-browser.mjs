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
async function activate(p,s){await p.waitForSelector(s,{visible:true});await p.focus(s);await p.keyboard.press('Enter');}
let n=0;
try{
 for(const width of [360,390,1440])for(const theme of ['light','dark']){
   const p=await browser.newPage();await p.setViewport({width,height:900,isMobile:width<761,hasTouch:width<761});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(origin+'/magiske_verber.html',{waitUntil:'networkidle0'});
   await p.waitForSelector('.sd-flags');
   await select(p,'uk',width);assert.equal(await txt(p,'h1'),'Чарівні дієслова');
   for(let index=0;index<8;index++){
     await activate(p,'#screen-menu:not(.hidden) .game-card:nth-child('+(index+1)+')');
     assert.ok((await txt(p,'#diffTitle')).length);
     await activate(p,'.diff:nth-child(2)');
     await select(p,'en',width);assert.match(await txt(p,'.diff.active .dn'),/Medium/);
     await select(p,'uk',width);assert.equal(await txt(p,'.diff.active .dn'),'Середній');
     await activate(p,'#diffStart');
     const state=()=>p.evaluate(()=>({id:S.queue[S.idx].id,options:[...document.querySelectorAll('.opt')].map(e=>[e.textContent,e.className]),correct:S.queue[S.idx].correct,idx:S.idx,answered:S.answered,locked:S.locked,progress:localStorage.getItem('magiske_verber_v1')}));
     const original=await state();
     const promptDa=await p.evaluate(()=>document.querySelector('.q-prompt').textContent);const instructionUk=await txt(p,'.q-instruction');
     await select(p,'en',width);assert.notEqual(await txt(p,'.q-instruction'),instructionUk);assert.deepEqual(await state(),original);
     if(index!==6){
       await p.evaluate(()=>document.querySelectorAll('.opt')[(S.queue[S.idx].correct+1)%S.queue[S.idx].options.length].click());
       const locked=await state();const explainEn=await txt(p,'#fbExplain');assert.ok(explainEn);
       await select(p,'uk',width);assert.notEqual(await txt(p,'#fbExplain'),explainEn);assert.deepEqual(await state(),locked);
       assert.equal(await txt(p,'#nextBtn'),'Далі →');
     }else await select(p,'uk',width);
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width+' mode '+index);
     await activate(p,'#screen-game:not(.hidden) .back-link');n++;
   }
   await p.waitForSelector('#screen-menu:not(.hidden) button[onclick="showStats()"]',{visible:true});await activate(p,'#screen-menu button[onclick="showStats()"]');assert.match(await txt(p,'#screen-stats h2'),/книга заклинань/);
   await select(p,'en',width);assert.equal(await txt(p,'#screen-stats h2'),'Your spellbook');
   assert.deepEqual(errors,[]);await p.close();
 }
 console.log('PASS',n,'eight game modes × mobile/desktop × light/dark; active mode, difficulty, question and locked answer/state invariance');
}finally{await browser.close();await new Promise(r=>server.close(r));}
