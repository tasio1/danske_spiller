import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import fs from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import vm from 'node:vm';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const games=['kort-og-vej','beskedjagten','butikslisten','vaelg-et-svar','sammensatte-ord','faste-makkerpar','nutids-r-vaerksted','falske-venner'];
const vars=['KortData','BESKEDJAGTEN_DATA','BUTIKSLISTEN','SVAR_DATA','ORDVAERKSTEDET_DATA','MAKKER_DATA','NUTIDS_DATA','FV_DATA'];
const configs={};let fields=0;
for(const [i,g] of games.entries()){
  const box={window:{}};vm.runInNewContext(await fs.readFile(resolve(root,g,'data.js'),'utf8'),box);vm.runInNewContext(await fs.readFile(resolve(root,g,'locale.js'),'utf8'),box);const data=JSON.parse(JSON.stringify(box.window[vars[i]])),catalog=JSON.parse(JSON.stringify(box.window.BatchLocale||box.window.MakkerLocale));
  configs[g]={data,catalog};const pilot=g==='faste-makkerpar';const msg=code=>pilot?catalog[code]:catalog[code].messages;
  for(const code of ['da','en','uk']){assert.deepEqual(Object.keys(msg(code)).sort(),Object.keys(msg('da')).sort(),g);assert.ok(Object.values(msg(code)).every(v=>typeof v==='string'&&v.trim()),g);fields+=Object.keys(msg(code)).length;}
  if(pilot){const ids=data.rounds.flatMap(r=>r.items.map(q=>q.id)).sort();for(const code of ['da','en','uk'])assert.deepEqual(Object.keys(catalog.settings[code]).sort(),ids);for(const code of ['en','uk'])assert.deepEqual(Object.keys(catalog.explanations[code]).sort(),ids);}
  else{const expectedFields={'vaelg-et-svar':['setting','speaker','goal','why1','why2'],'sammensatte-ord':['hintDa','explanationDa'],'nutids-r-vaerksted':['cue'],'falske-venner':['setting','explanation']}[g];if(expectedFields){const rows=Array.isArray(data)?data:data.rounds.flatMap(r=>r.items);for(const code of ['da','en','uk']){assert.deepEqual(Object.keys(catalog[code].items).sort(),rows.map(q=>q.id).sort(),g);for(const q of rows){const m=catalog[code].items[q.id];assert.deepEqual(Object.keys(m).sort(),expectedFields.slice().sort(),g);for(const f of expectedFields){assert.ok(m[f].trim());if(code==='da')assert.equal(m[f],q[f]);fields++;}}}}}
  const html=await fs.readFile(resolve(root,g,'index.html'),'utf8');for(const m of html.matchAll(/data-i18n(?:-aria-label|-title|-placeholder)?="([^"]+)"/g))assert.ok(msg('da')[m[1]],`${g} ${m[1]}`);
}
console.log('PASS '+fields+' nonempty localized message/item fields plus all Faste settings/explanations, keys and static annotation coverage');
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{try{let pathname=new URL(req.url,'http://127.0.0.1').pathname;if(pathname.endsWith('/'))pathname+='index.html';const file=resolve(root,'.'+decodeURIComponent(pathname));if(!file.startsWith(root+sep))throw Error('path');const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});res.end(bytes);}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const read=(p,s)=>p.$eval(s,e=>e.textContent.trim());const list=(p,s)=>p.$$eval(s,es=>es.map(e=>e.textContent.trim()));
const codeTitle=(g,c)=>g==='faste-makkerpar'?configs[g].catalog[c].gameName:configs[g].catalog[c].messages.title;
async function go(p,g){await p.goto(origin+'/'+g+'/index.html',{waitUntil:'networkidle0'});await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));}
async function locale(p,width,code){if(width<761){await p.click('.sd-flag-trigger');await p.click('.sd-flags-panel [data-locale="'+code+'"]');}else await p.click('.sd-flags-wide [data-locale="'+code+'"]');assert.equal(await p.$eval('.sd-flags-wide [aria-pressed=true]',e=>e.dataset.locale),code);}
const chooseSel=g=>g==='beskedjagten'?'.bj-choice':g==='sammensatte-ord'?'.ow-choice':g==='nutids-r-vaerksted'?'#proof button':'#choices button';
const startSel=g=>g==='kort-og-vej'?'#maps button':g==='beskedjagten'?'#start':g==='butikslisten'?'#aisles button':g==='sammensatte-ord'?'#play':'#rounds button';
const feedbackSel=g=>g==='nutids-r-vaerksted'?'#proof-feedback':'#feedback';
const promptSels={'kort-og-vej':['#start','#directions','#grid'],'beskedjagten':['#old','#new'],'butikslisten':['#shopping'],'vaelg-et-svar':['#utterance'],'sammensatte-ord':['#prompt'],'faste-makkerpar':['#utterance'],'nutids-r-vaerksted':['#sentence'],'falske-venner':['#utterance']};
async function snapshot(p,g){return {prompt:await Promise.all(promptSels[g].map(s=>read(p,s))),choices:await list(p,chooseSel(g))};}
function trace(router){let [start,facing,route]=router,x=start%3,y=Math.floor(start/3);const d=[[0,-1],[1,0],[0,1],[-1,0]];for(const act of route){facing=(facing+(act==='L'?3:act==='R'?1:0))%4;x+=d[facing][0];y+=d[facing][1];}return y*3+x;}
async function record(p,g,index){const d=configs[g].data;if(g==='kort-og-vej')return {correct:d.maps[0].cells[trace(d.routes[0][index])]} ;if(g==='butikslisten'){const q=d.aisles[0].items[index];return {correct:q.target.join(' ')};}if(g==='beskedjagten'){const notice=await read(p,'#new');const q=d.find(x=>x.template.replace('{værdi}',x.new)===notice);assert.ok(q);return {correct:q.kind==='time'?'kl. '+q.new:q.new};}if(g==='sammensatte-ord'){const prompt=(await read(p,'#prompt')).replace('___blankt felt','___');const q=d.find(x=>x.context===prompt);assert.ok(q,prompt);return q;}return d.rounds[0].items[index];}
async function answer(p,g,q,wrong=false){const sel=chooseSel(g),opts=await list(p,sel);let correct=g==='nutids-r-vaerksted'?(q.present?'spiser':'spise'):q.correct;const at=opts.indexOf(correct);assert.notEqual(at,-1,`${g} expected ${correct} in ${opts}`);const pick=wrong?(at+1)%opts.length:at;await p.click(sel+':nth-child('+(pick+1)+')');if(g==='nutids-r-vaerksted'){assert.ok(await p.$eval('#edit',e=>!e.hidden));return;}assert.ok(await p.$eval('#next',e=>!e.hidden));assert.ok(await p.$$eval(sel,es=>es.every(e=>e.disabled||e.getAttribute('aria-disabled')==='true')));}
async function editNutids(p,q){await p.click(q.present===q.shownR?'#keep':'#change');assert.ok(await p.$eval('#next',e=>!e.hidden));assert.ok(await p.$$eval('#edit-choices button',es=>es.every(e=>e.getAttribute('aria-disabled')==='true')));}
const widths=[360,390,1440],modes=['light','dark'];let flows=0;
try{await fs.mkdir('test-output',{recursive:true});for(const width of widths)for(const mode of modes){
  const ctx=await browser.createBrowserContext();const p=await ctx.newPage();await p.setViewport({width,height:844,isMobile:width<500,hasTouch:width<500});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:mode},{name:'prefers-reduced-motion',value:'reduce'}]);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  for(const g of games){await go(p,g);for(const c of ['da','uk','en']){await locale(p,width,c);assert.equal(await read(p,'main h1'),codeTitle(g,c),g+' title '+c);assert.equal(await p.$eval('main h1',e=>e.lang),c);assert.equal(await p.$eval('html',e=>e.lang),'da');assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+.5),g+' width');}
    await locale(p,width,'da');await p.click(startSel(g));const q=await record(p,g,0),before=await snapshot(p,g);assert.ok(before.choices.length>=2);assert.equal(await read(p,feedbackSel(g)),'');
    await locale(p,width,'uk');assert.deepEqual(await snapshot(p,g),before,g+' unlocked exercise changed');await locale(p,width,'en');assert.deepEqual(await snapshot(p,g),before);await locale(p,width,'da');await answer(p,g,q,true);const da=await read(p,feedbackSel(g));assert.ok(da,g+' empty feedback');
    await locale(p,width,'uk');const uk=await read(p,feedbackSel(g));assert.notEqual(uk,da,g+' no Ukrainian feedback');assert.deepEqual(await snapshot(p,g),before,g+' locked exercise changed');await locale(p,width,'en');assert.notEqual(await read(p,feedbackSel(g)),uk,g+' no English feedback');assert.deepEqual(await snapshot(p,g),before);
    if(g==='nutids-r-vaerksted'){await editNutids(p,q);const en=await read(p,'#edit-feedback');await locale(p,width,'uk');assert.notEqual(await read(p,'#edit-feedback'),en);assert.deepEqual(await snapshot(p,g),before);}
    if(width===360&&mode==='light'){
      await locale(p,width,'uk');await p.screenshot({path:'test-output/batch1-'+g+'-uk-360.png'});
      await locale(p,width,'da');const total=g==='nutids-r-vaerksted'?8:6;for(let i=1;i<total;i++){await p.click('#next');const row=await record(p,g,i);await answer(p,g,row);if(g==='nutids-r-vaerksted')await editNutids(p,row);}await p.click('#next');const score=await read(p,'#score');assert.match(score,g==='nutids-r-vaerksted'?/15 af 16/:/5 af 6/,g+' wrong score');await locale(p,width,'uk');assert.notEqual(await read(p,'#score'),score);await locale(p,width,'en');const retry=['beskedjagten','sammensatte-ord'].includes(g)?'#misses':'#retry';assert.ok(await p.$eval(retry,e=>!e.hidden));await p.click(retry);assert.deepEqual(await Promise.all(promptSels[g].map(s=>read(p,s))),before.prompt,g+' replay wrong item');await locale(p,width,'da');
    }
    assert.deepEqual(errors,[],g+' JS errors');flows++;console.log('PASS '+g+' '+width+' '+mode+' DA/EN/UK, locked/unlocked state'+(width===360&&mode==='light'?' score and mistake replay':''));
  }await ctx.close();
}
// Cached old HTML/new scripts without optional locale helper or catalog: Danish fallback, no crash.
for(const g of games){const p=await browser.newPage();await p.setViewport({width:390,height:844});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.setRequestInterception(true);p.on('request',async r=>{if(r.url().endsWith('/shared/game-locale.js')||r.url().endsWith('/'+g+'/locale.js'))return r.respond({status:404,body:''});if(process.env.BATCH1_OLD_ROOT&&r.url().endsWith('/'+g+'/index.html'))return r.respond({status:200,contentType:'text/html;charset=utf-8',body:await fs.readFile(resolve(process.env.BATCH1_OLD_ROOT,g,'index.html'))});return r.continue();});await go(p,g);await locale(p,390,'uk');assert.equal(await read(p,'main h1'),codeTitle(g,'da'));await p.click(startSel(g));const q=await record(p,g,0);await answer(p,g,q);if(g==='nutids-r-vaerksted')await editNutids(p,q);assert.deepEqual(errors,[]);await p.close();}
console.log('PASS '+flows+' responsive locale flows, 8 full-score/mistake replay paths and 8 mixed-cache fallbacks');
}finally{await browser.close();await new Promise(r=>server.close(r));}