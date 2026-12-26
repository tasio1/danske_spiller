const {pathToFileURL}=require('node:url');const {resolve}=require('node:path');const root=resolve(process.env.SJOVT_TEST_ROOT||'dist');const gameURL=g=>pathToFileURL(resolve(root,g,'index.html')).href;
const assert=require('node:assert/strict');
const pp=require('puppeteer-core');
const chrome=process.env.CHROME_PATH;
(async()=>{let b=await pp.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});let count=0,locked=0,kb=0;
try{for(const width of [360,390,1440])for(const dark of [false,true]){
const context=await b.createBrowserContext();const p=await context.newPage();let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:dark?'dark':'light'}]);
await p.goto(gameURL('boejningsvaerkstedet'));await p.evaluate(()=>window.Sjovt.locale.set('da'));
for(let m=0;m<6;m++){
await p.evaluate(i=>{document.querySelectorAll('.mode-btn')[i].click();document.querySelector('#btn-play').click()},m);
const snap=()=>p.evaluate(()=>({p:document.getElementById('progress-count').textContent,options:Array.from(document.querySelectorAll('.opt .otxt,.tile,.slot,input')).map(n=>n.value??n.textContent),stimulus:document.querySelector('.lemma,.adj-lemma,.context,.frame')?.textContent,data:JSON.stringify(window.BOEJNINGS_DATA),over:document.documentElement.scrollWidth>innerWidth}));
const before=await snap();assert.ok(before.p.startsWith('1/'),m+' '+JSON.stringify(errors));
for(const l of ['en','uk','da']){await p.evaluate(l=>window.Sjovt.locale.set(l),l);let now=await snap();assert.deepEqual(now.options,before.options);assert.equal(now.p,before.p);assert.equal(now.data,before.data);assert.equal(now.stimulus,before.stimulus);assert.equal(now.over,false,m+' '+l+' width '+width)}
if(m===0||m===2||m===3){await p.evaluate(()=>document.querySelectorAll('#item-host input').forEach(n=>n.value='zzz'));if(width===390&&!dark){await p.keyboard.press('Enter');kb++;}else await p.evaluate(()=>document.querySelector('#item-host .btn.accent').click());}else if(m===1){
let words=await p.evaluate(()=>[...document.querySelectorAll('.tile')].map(n=>n.textContent));
let chosen=words.slice(0,3); // choose an ordering guaranteed not to begin with the article where possible
let nonArticle=words.find(x=>!['en','et','den','det','de'].includes(x));if(nonArticle)chosen=[nonArticle,...words.filter(x=>x!==nonArticle).slice(0,2)];
await p.evaluate(a=>a.forEach(w=>[...document.querySelectorAll('.tile')].find(x=>x.textContent===w).click()),chosen);
}else{
let i=await p.evaluate(()=>{let s=document.querySelector('.context').textContent;let a=Object.values(window.BOEJNINGS_DATA).flat().filter(x=>x.context?.replace(/_{2,}/g,'')===s);let correct=new Set(a.map(x=>x.correct));let idx=[...document.querySelectorAll('.otxt')].findIndex(x=>!correct.has(x.textContent));return idx<0?0:idx;});if(width===390&&!dark){await p.keyboard.press(String(i+1));kb++;}else await p.evaluate(i=>document.querySelectorAll('.opt')[i].click(),i);}
let isLocked=await p.evaluate(()=>!!document.querySelector('.slip.wrong'));if(isLocked){locked++;let a=await p.evaluate(()=>document.querySelector('.sol.bad').textContent),pos=await p.evaluate(()=>document.getElementById('progress-count').textContent);
for(const l of ['en','uk','da']){await p.evaluate(l=>window.Sjovt.locale.set(l),l);assert.equal(await p.evaluate(()=>document.querySelector('.sol.bad').textContent),a);assert.equal(await p.evaluate(()=>document.getElementById('progress-count').textContent),pos);assert.equal(await p.evaluate(()=>document.querySelector('.note').lang),l);assert.equal(await p.evaluate(()=>document.querySelector('.slip .btn').textContent),{en:'Next',uk:'Далі',da:'Videre'}[l]);}
}
await p.evaluate(()=>document.querySelector('#btn-back').click());assert.deepEqual(errors,[]);count++;
}
await context.close();
}
console.log('PASS',count,'mode × viewport × theme; locked wrong states',locked,'keyboard',kb);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
