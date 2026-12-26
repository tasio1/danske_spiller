import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import vm from 'node:vm';
const require=createRequire(import.meta.url);
const pp=require(process.env.LOCALE_PUPPETEER_DIR||'puppeteer-core');
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const published=path.join(repo,'dist');
const site=path.resolve(process.env.SJOVT_TEST_ROOT||(fs.existsSync(path.join(published,'laeseforstaaelse','index.html'))?published:repo));
const root=path.join(site,'laeseforstaaelse');
for(const [f,digest] of Object.entries({
  'data-cloze.js':'04c2ae04c21bd7db6964067be171baf370d0b40232f9ce7e37a43cff25e9e474',
  'data-insert.js':'88ebd08e8a0194ea74c68f6579ac845765baf0a787e2c1c6c806e90aac8b964d',
  'data-mc.js':'a6977524b772ceb3fd574bd1f3e521fc6ce810be32ac3952396bd1255fa3f3a4',
  'data-skim.js':'0405135be76b7064990e76b44527ac6f0f5ecc6381cf2b98ee595b82a7e937fe'
})){assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n')).digest('hex'),digest,'exact baseline corpus '+f);}

const sandbox={window:{}}; for(const f of ['data-mc.js','data-skim.js','data-insert.js','data-cloze.js','locale.js'])vm.runInNewContext(fs.readFileSync(path.join(root,f),'utf8'),sandbox);
const data=sandbox.window, ids=Object.entries(data).filter(([k])=>k.startsWith('LAESE_')).flatMap(([,a])=>a.flatMap(t=>(t.questions||t.gaps).map(q=>q.id)));
assert.equal(ids.length,73); assert.equal(new Set(ids).size,73);
const cat=data.LaeseLocale;for(const c of ['da','en','pl']){assert.deepEqual(Object.keys(cat[c].items).sort(),ids.slice().sort());assert.deepEqual(Object.keys(cat[c].messages).sort(),Object.keys(cat.da.messages).sort());for(const r of Object.values(cat[c].items))assert(r.note.trim());}
for(const c of ['en','pl'])for(const id of ids)assert.notEqual(cat[c].items[id].note,cat.da.items[id].note);
const chrome=process.env.CHROME_PATH||(process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':null);assert(chrome,'CHROME_PATH required outside Windows');
async function selectPolishTest(p,c){return p.evaluate(c=>Sjovt.locale.set(c),c);}
const b=await pp.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
const href=pathToFileURL(path.join(root,'index.html')).href;
const modes=['mc','skim','insert','cloze'];let checks=0;
try{for(const width of [360,390,1440])for(const scheme of ['light','dark']){const context=await b.createBrowserContext(), p=await context.newPage();await p.setViewport({width,height:844,isMobile:width<500,hasTouch:width<500});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:scheme},{name:'prefers-reduced-motion',value:'reduce'}]);let err=[],external=[];p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))external.push(r.url());});await p.goto(href,{waitUntil:'networkidle0'});await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));for(const mode of modes){await selectPolishTest(p,'pl');assert.equal(await p.$eval('#screen-start h1',n=>n.textContent),cat.pl.messages.title);assert.equal(await p.$eval('#ctl-mode [data-mode='+mode+']',n=>n.textContent),cat.pl.messages['mode_'+mode]);await p.focus('#ctl-mode [data-mode='+mode+']');await p.keyboard.press('Enter');await p.click('#btn-play');const first=await p.evaluate(mode=>{const h=document.querySelector('#lf-text h1, #lf-text h2');return LAESE_DATA[mode].find(t=>h.textContent===t.title);},mode);assert(first);const assessed=()=>p.evaluate(()=>({head:document.querySelector('#lf-text h1, #lf-text h2').textContent,options:[...document.querySelectorAll('#lf-q .dc-quiz-option, #lf-q .lf-block')].map(e=>e.getAttribute('data-block')||e.textContent),draft:document.querySelector('#lf-input')?.value}));if(mode==='skim')await p.type('#lf-input','xyz wrong');const before=await assessed();await selectPolishTest(p,'en');assert.deepEqual(await assessed(),before);const head=await p.$eval('#lf-qnum',n=>n.textContent);assert(/Question|Insert the paragraph|Gap/.test(head));assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));const q=(first.questions||first.gaps)[0];if(mode==='mc'){await p.click('#lf-q .dc-quiz-option:nth-child('+((q.correct+1)%q.options.length+1)+')');}else if(mode==='skim'){assert.equal(await p.$eval('#lf-input',e=>e.value),'xyz wrong');await p.click('#btn-submit');}else if(mode==='insert'){const wrong=first.blocks.find(x=>x.id!==first.solution[q.id]);await p.click('#lf-q [data-block="'+wrong.id+'"]');await p.click('#lf-text [data-gap="'+q.id+'"]');}else{await p.click('#lf-q [data-opt="'+((q.correct+1)%q.options.length)+'"]');}await p.waitForSelector('.lf-fb-box');await selectPolishTest(p,'pl');assert((await p.$eval('.lf-fb-box',x=>x.textContent)).includes(cat.pl.items[q.id].note));await selectPolishTest(p,'da');assert((await p.$eval('.lf-fb-box',x=>x.textContent)).includes(cat.da.items[q.id].note));assert.equal(await p.$eval('#lf-text h1, #lf-text h2',e=>e.textContent),first.title);assert.equal(err.length,0);assert.deepEqual(external,[]);await p.click('#btn-menu');checks++;}await context.close();console.log(width,scheme,'four mode switches and feedback pass');}
const context=await b.createBrowserContext(),p=await context.newPage();let external=[];p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))external.push(r.url());});await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith('/locale.js')?r.abort():r.continue());await p.goto(href,{waitUntil:'networkidle0'});await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));await selectPolishTest(p,'pl');assert.equal(await p.$eval('#screen-start h1',e=>e.textContent),'Læseforståelse');assert(await p.$eval('.lf-app > .lf-msg',e=>!e.hidden&&e.lang==='pl'&&e.textContent.trim().length>0));await p.click('#btn-play');assert(await p.$eval('.lf-app > .lf-msg',e=>!e.hidden));assert.deepEqual(external,[]);await context.close();console.log('PASS',checks,'mode/theme/viewport cases, 73 stable IDs and missing-catalog fallback');}finally{await b.close();}
