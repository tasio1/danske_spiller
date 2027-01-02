// Compact active exercise screen: actual release artifact, never a user browser/profile.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {launch} from './lib/harness.mjs';

const root=path.resolve(process.env.DIST||'dist');
const route='en-og-et/index.html';
const html=(await fs.readFile(path.join(root,route),'utf8')).replace(/\r\n/g,'\n');
const corpus=html.slice(html.indexOf('const DATA=['),html.indexOf('/* ===================== SPEECH SYNTHESIS'));
assert.equal(createHash('sha256').update(corpus).digest('hex'),'959950e41f1009f442f5d4d479cc6c50ca288f5cc9ea9263a0b06b98400cbd04','immutable curriculum');
const forms={
 da:{'bestemt ental':'bestemt ental','ubestemt ental':'ubestemt ental','bestemt flertal':'bestemt flertal','ubestemt flertal':'ubestemt flertal'},
 en:{'bestemt ental':'definite singular','ubestemt ental':'indefinite singular','bestemt flertal':'definite plural','ubestemt flertal':'indefinite plural'},
 uk:{'bestemt ental':'означена форма однини','ubestemt ental':'неозначена форма однини','bestemt flertal':'означена форма множини','ubestemt flertal':'неозначена форма множини'},
 pl:{'bestemt ental':'forma określona liczby pojedynczej','ubestemt ental':'forma nieokreślona liczby pojedynczej','bestemt flertal':'forma określona liczby mnogiej','ubestemt flertal':'forma nieokreślona liczby mnogiej'}
};
const score={da:'Point: ',en:'Score: ',uk:'Бали: ',pl:'Punkty: '};
const streak={da:'Serie: ',en:'Streak: ',uk:'Серія: ',pl:'Seria: '};
const progress={da:'Fremskridt',en:'Progress',uk:'Прогрес',pl:'Postęp'};
const placeholders={da:'Svar',en:'Answer',uk:'Відповідь',pl:'Odpowiedź'};
const inputNames={da:'Skriv her...',en:'Type here...',uk:'Напишіть тут...',pl:'Wpisz tutaj...'};
const lang=async(p,l)=>{await p.evaluate(l=>Sjovt.locale.set(l),l);assert.equal(await p.evaluate(()=>localeCode()),l);};
const click=async(p,s)=>{await p.waitForSelector(s,{visible:true});await p.$eval(s,e=>e.click());};
const text=(p,s)=>p.$eval(s,e=>e.textContent.trim());
const snapshot=p=>p.evaluate(()=>({mode,idx,correct,streak,answered,question:current&&[current.s,current.w,current.lemma,current.form,current.answer],queue:queue.map(q=>q.s||q.w||q.a),typed:answerInput.value,disabled:answerInput.disabled,store:localStorage.getItem('en_et_traener_v1'),timer:timer!==null}));
const browser=await launch();
let cases=0;
async function pageAt(base,width,theme,l){
 const ctx=await browser.createBrowserContext(),p=await ctx.newPage(),errors=[],external=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))external.push(r.url());});
 await p.setViewport({width,height:width===360?740:width===390?844:900,isMobile:width<761,hasTouch:width<761});
 await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:theme},{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.goto(pathToFileURL(path.join(base,route)).href,{waitUntil:'networkidle0'});
 await p.waitForFunction(()=>!document.querySelector('.sd-pre'));
 await lang(p,l);
 return {p,close:async()=>{assert.deepEqual(errors,[]);assert.deepEqual(external,[]);await ctx.close();}};
}
async function startExactSentence(p){
 // Only the test controls queue order; preserve every original item and native game logic.
 await p.evaluate(()=>{const original=shuffle;shuffle=items=>{shuffle=original;const q=original(items),want=['bestemt ental','ubestemt ental','bestemt flertal','ubestemt flertal'];for(let i=0;i<want.length;i++){const j=q.findIndex(x=>x.lemma==='æble'&&x.form===want[i]);if(j<0)throw Error('missing æble fixture');[q[i],q[j]]=[q[j],q[i]];}return q;};});
 await click(p,'[data-mode=sentence]');
 assert.equal(await p.evaluate(()=>current.lemma+' '+current.form),'æble bestemt ental');
}
async function visibleTitle(p,active){
 const h=await p.$eval('.book > header',e=>({height:e.getBoundingClientRect().height,clip:getComputedStyle(e).clipPath,heading:e.querySelector('h1').textContent}));
 assert.ok(h.heading);
 if(active){assert.ok(h.height<=1&&h.clip!=='none','active heading is visually hidden');}
 else assert.ok(h.height>24&&h.clip==='none','menu/summary heading visible');
 const ax=await p.createCDPSession();
 try{const {nodes}=await ax.send('Accessibility.getFullAXTree');assert(nodes.some(n=>!n.ignored&&n.role?.value==='heading'&&n.name?.value?.toLocaleUpperCase()===h.heading.toLocaleUpperCase()&&n.properties?.some(prop=>prop.name==='level'&&prop.value?.value===1)),'semantic heading retained');}finally{await ax.detach();}
}
async function hud(p,l,done,correct,streakValue,total=12){
 assert.equal(await text(p,'#scorePill'),score[l]+correct+' / '+total);
 assert.equal(await text(p,'#streakPill'),streak[l]+streakValue);
 const h=await p.evaluate(()=>{const box=document.querySelector('.score-progress'),bar=document.querySelector('#progress-bar'),s=document.querySelector('#scorePill'),st=document.querySelector('#streakPill'),b=bar.getBoundingClientRect(),r=s.getBoundingClientRect(),row=st.getBoundingClientRect();return {group:box.contains(s)&&box.contains(bar),sameRow:Math.abs((b.top+b.bottom)-(r.top+r.bottom))<6,streakRow:Math.abs((b.top+b.bottom)-(row.top+row.bottom))<8,width:b.width,aria:[bar.getAttribute('aria-label'),Number(bar.getAttribute('aria-valuenow')),Number(bar.getAttribute('aria-valuemax'))],fill:parseFloat(document.querySelector('#progress').style.width),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1};});
 assert.ok(h.group&&h.sameRow&&h.streakRow&&h.width>=24,'score, progress and streak compact row');
 assert.deepEqual(h.aria,[progress[l],done,total]);
 assert.ok(Math.abs(h.fill-done/total*100)<0.001,'actual completed-question fill');assert.ok(!h.overflow,'horizontal overflow');
}
async function cue(p,l){
 await p.evaluate(()=>document.fonts.ready);
 const inputGeometry=await p.evaluate(()=>{const i=document.querySelector('#answerInput'),s=getComputedStyle(i,'::placeholder'),cs=getComputedStyle(i),measure=document.createElement('canvas').getContext('2d'),button=document.querySelector('#submitBtn');measure.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;return {placeholder:i.placeholder,name:i.getAttribute('aria-label'),available:i.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),text:measure.measureText(i.placeholder).width,input:i.getBoundingClientRect().height,button:button.getBoundingClientRect().height,typedFont:parseFloat(cs.fontSize)};});
 assert.equal(inputGeometry.placeholder,placeholders[l]);assert.equal(inputGeometry.name,inputNames[l]);assert(inputGeometry.available>=inputGeometry.text&&inputGeometry.input>=44&&inputGeometry.button>=44&&inputGeometry.typedFont>=20,'complete visible short placeholder and sufficiently large input/submit with readable typed answer');
 const c=await p.evaluate(()=>{const w=document.querySelector('#word'),h=document.querySelector('#hint'),i=document.querySelector('#answerInput');return {form:current.form,lemma:current.lemma,word:w.textContent,raw:current.s.replace('___',''),hint:h.textContent.trim(),lemmaLang:h.querySelector('strong')?.lang,desc:i.getAttribute('aria-describedby'),order:h.getBoundingClientRect().bottom<=w.getBoundingClientRect().top+1&&h.nextElementSibling===w.parentElement,wordSize:parseFloat(getComputedStyle(w).fontSize),lemmaSize:parseFloat(getComputedStyle(h.querySelector('.cue-lemma')).fontSize),cueSize:parseFloat(getComputedStyle(h.querySelector('.cue-form')).fontSize),gap:w.querySelector('.sd-gap')!==null};});
 assert.equal(c.hint,c.lemma+' '+forms[l][c.form]);assert.equal(c.lemmaLang,'da');assert.equal(c.desc,'hint');assert(c.order&&c.lemmaSize>=28&&c.lemmaSize>c.wordSize&&c.wordSize>c.cueSize&&c.gap,'prominent Danish lemma first, concise form then contextual sentence in visual and reading order');
 assert.equal(c.word.replace(/\s+/g,' ').trim(),c.raw.replace(/\s+/g,' ').trim());
 const ax=await p.createCDPSession();try{const {nodes}=await ax.send('Accessibility.getFullAXTree');assert(nodes.some(n=>!n.ignored&&n.role?.value==='textbox'&&n.description?.value?.includes(c.lemma)&&n.description.value.includes(forms[l][c.form])),'input exposes form and lemma to assistive technology');}finally{await ax.detach();}
}
async function submit(p,ok){
 const val=ok?await p.evaluate(()=>current.answer):'xyz';
 await p.waitForSelector('#answerInput',{visible:true});await p.type('#answerInput',val);await click(p,'#submitBtn');
 assert(await p.$eval('#message',(e,ok)=>e.classList.contains(ok?'sd-fb--ok':'sd-fb--bad'),ok));
 assert(await p.$eval('#answerInput',e=>e.disabled),'answer locks');
}
try{
 for(const width of [360,390,1440])for(const theme of ['light','dark'])for(const l of Object.keys(forms)){
  const {p,close}=await pageAt(root,width,theme,l);
  await visibleTitle(p,false);await startExactSentence(p);await visibleTitle(p,true);await cue(p,l);await hud(p,l,0,0,0);
  // Preserve typed input, current question and progress on real locale changes.
  await p.type('#answerInput','x');let before=await snapshot(p);await lang(p,l==='uk'?'en':'uk');await lang(p,l);assert.deepEqual(await snapshot(p),before);await p.$eval('#answerInput',e=>e.value='');
  if(process.env.ENET_SHOT_DIR&&l==='uk'){await fs.mkdir(process.env.ENET_SHOT_DIR,{recursive:true});await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(process.env.ENET_SHOT_DIR,'after-'+width+'-'+theme+'.png')});}
  let right=0,run=0;
  for(let n=0;n<12;n++){
   if(n<4)await cue(p,l);
   const ok=n!==1;await submit(p,ok);right+=ok?1:0;run=ok?run+1:0;await hud(p,l,n+1,right,run);
   if(n===1){const locked=await snapshot(p);await lang(p,l==='pl'?'da':'pl');await lang(p,l);assert.deepEqual(await snapshot(p),locked);assert(await p.$eval('#message',e=>e.classList.contains('sd-fb--bad')));}
   await click(p,'#next');
  }
  await p.waitForSelector('#end:not(.hidden)',{visible:true});await visibleTitle(p,false);assert.equal(await p.evaluate(()=>correct),11);
  await click(p,'#againBtn');await hud(p,l,0,0,0);await visibleTitle(p,true);await click(p,'#homeBtn');await visibleTitle(p,false);
  for(const [m,form] of [['definite','bestemt ental'],['plural','ubestemt flertal']]){
   await click(p,'[data-mode='+m+']');assert.equal(await text(p,'#hint'),forms[l][form]);assert(await p.evaluate(()=>document.querySelector('#word').getBoundingClientRect().bottom<=document.querySelector('#hint').getBoundingClientRect().top+1));await click(p,'#homeBtn');
  }
  await click(p,'[data-mode=speed]');assert(await p.evaluate(()=>timer!==null&&getComputedStyle(document.querySelector('#progress-bar')).display==='none'&&getComputedStyle(document.querySelector('#timerPill')).display!=='none'));await click(p,'#homeBtn');assert.equal(await p.evaluate(()=>timer),null);
  await close();cases++;console.log('PASS compact en/et',width,theme,l,'12-answer flow, scores, progress, locale, accessibility, replay, speed');
  if(process.env.ENET_COMPARE_ROOT&&process.env.ENET_SHOT_DIR&&l==='uk'){
   const old=await pageAt(path.resolve(process.env.ENET_COMPARE_ROOT),width,theme,l);await startExactSentence(old.p);await old.p.evaluate(()=>scrollTo(0,0));await old.p.screenshot({path:path.join(process.env.ENET_SHOT_DIR,'before-'+width+'-'+theme+'.png')});await old.close();
  }
 }
 console.log('PASS',cases,'compact active exercise scenarios and unchanged curriculum digest');
 // Exactly one native main landmark, holding the exercise, on the menu and after entering play.
 const landmark=async(p,inside)=>{
  await p.waitForSelector(inside,{visible:true});
  assert.deepEqual(await p.evaluate(inside=>{const m=[...document.querySelectorAll('main,[role=main]')],nav=document.querySelector('nav.sd-bar');return {tags:m.map(e=>e.tagName),holds:!!m[0]?.contains(document.querySelector(inside)),navOutside:!!nav&&!m[0]?.contains(nav)};},inside),{tags:['MAIN'],holds:true,navOutside:true},'one main landmark around '+inside);
  const ax=await p.createCDPSession();try{const {nodes}=await ax.send('Accessibility.getFullAXTree');assert.equal(nodes.filter(n=>!n.ignored&&n.role?.value==='main').length,1,'one exposed main landmark');}finally{await ax.detach();}
 };
 {
  const {p,close}=await pageAt(root,390,'light','da');
  await landmark(p,'[data-mode=enet]');await click(p,'[data-mode=enet]');await landmark(p,'#btnEn');await click(p,'#homeBtn');await landmark(p,'[data-mode=enet]');
  await close();console.log('PASS main landmark en/et menu and play');
 }
 {
  const ctx=await browser.createBrowserContext(),p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
  await p.goto(pathToFileURL(path.join(root,'danske-phraser/dansk-mester.html')).href,{waitUntil:'networkidle0'});
  await p.waitForFunction(()=>!document.querySelector('.sd-pre'));
  // Home, path, category 1, its multiple-choice mode: the visible route through the mode chooser.
  for(const s of ['.path-card.verbs','.cat','.mode']){await landmark(p,s);await click(p,s);}
  await landmark(p,'#opts .opt');
  const total=await p.evaluate(()=>G.cfg.pool.length);
  assert.deepEqual(await p.evaluate(()=>[route.name,G.cfg.mode,G.cfg.path,G.cfg.ci,G.cfg.pool.length]),['quiz','mc','verbs',0,await p.evaluate(()=>DATA.verbs.categories[0].items.length)],'category 1 multiple choice');
  for(let i=0;i<total;i++){
   await p.waitForFunction(i=>G.idx===i&&!G._answered&&document.querySelector('#opts .opt:not(:disabled)'),{polling:50},i);
   // The correct option is found by its stable item key, never by the rendered answer text.
   assert.equal(await p.evaluate(()=>{const right=[...document.querySelectorAll('#opts .opt')].filter(x=>optionKey.get(x)===G._key);if(right.length===1)right[0].click();return right.length;}),1,'one correct option for question '+(i+1));
  }
  await landmark(p,'#finishBtnRow button');
  assert.deepEqual(await p.evaluate(()=>[route.name,route.cfg.path,route.cfg.ci,G.idx,G.correct,G.total,document.querySelector('.result .kv .v').textContent,!!document.querySelector('#opts')]),['quiz','verbs',0,total,total,total,total+'/'+total,false],'summary of the finished round');
  assert.deepEqual(errors,[]);await ctx.close();console.log('PASS main landmark Dansk Mester menu, path, modes, quiz and summary');
 }
}finally{await browser.close();}
