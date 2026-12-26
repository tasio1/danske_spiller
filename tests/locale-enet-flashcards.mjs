import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
const txt=(p,s)=>p.$eval(s,e=>e.textContent.trim());
const activate=async(p,s)=>{await p.waitForSelector(s,{visible:true});await p.$eval(s,e=>e.click());};
async function select(p,code,width){
 if(width<761){await p.focus('.sd-flag-trigger');await p.keyboard.press('Enter');const target='.sd-flags-panel [data-locale="'+code+'"]';await p.waitForSelector(target,{visible:true});await p.focus(target);await p.keyboard.press('Enter');}
 else {await p.focus('.sd-flags-wide [data-locale="'+code+'"]');await p.keyboard.press('Enter');}
 assert.equal(await p.evaluate(()=>Sjovt.locale.get()),code);
}
let n=0;
try{
 for(const width of [360,1280]){
  const p=await browser.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.goto(pathToFileURL(resolve(root,'en-og-et/index.html')).href,{waitUntil:'load'});await p.waitForFunction(()=>document.documentElement.hasAttribute('data-sd-locale-ready'));
  await select(p,'uk',width);
  assert.match(await txt(p,'header h1'),/Країна дивовижних слів/);
  assert.match(await txt(p,'[data-mode=enet] h3'),/En чи et/);assert.match(await txt(p,'[data-mode=definite] h3'),/Означена форма/);assert.match(await txt(p,'[data-mode=plural] h3'),/Множина/);
  assert.equal(await p.evaluate(()=>Object.keys(ENET_LOCALE.notes).length),229);
  await activate(p,'[data-mode=enet]');
  const state=()=>p.evaluate(()=>({mode,style,idx,correct,streak,answered,question:current&&[current.w,current.s,current.a,current.b],choices:[...document.querySelectorAll('#optionsBox .opt')].map(e=>e.textContent),store:localStorage.getItem('en_et_traener_v1'),typed:answerInput.value}));
  const q=await state();await select(p,'en',width);assert.deepEqual(await state(),q);
  await p.evaluate(()=>document.querySelector(current.a==='en'?'#btnEt':'#btnEn').click());const locked=await state();assert.match(await txt(p,'#message'),/Correct answer/);
  await select(p,'uk',width);assert.deepEqual(await state(),locked);assert.match(await txt(p,'#message'),/Правильна відповідь/);
  assert.deepEqual(errors,[]);await p.close();n++;
  const f=await browser.newPage(),fErrors=[];f.on('pageerror',e=>fErrors.push(e.message));await f.setViewport({width,height:900});await f.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await f.goto(pathToFileURL(resolve(root,'danish_flashcards/danish_flashcards_game/index.html')).href,{waitUntil:'load'});await f.waitForSelector('.flashcard');
  await select(f,'uk',width);assert.match(await txt(f,'#game-title'),/Картки з дієсловами/);
  assert.equal(await f.evaluate(()=>verbs.length),150);
  for(const code of ['uk','en']){
   await select(f,code,width);
   const failures=await f.evaluate(code=>{const errors=[];const saved=currentIndex;for(let i=0;i<verbs.length;i++){currentIndex=i;renderCard();const v=verbs[i],locale=VERB_LOCALE.verbs[v.infinitive];const expected=code==='uk'?locale.noteUk:locale.noteEn;const actual=document.querySelector('.verb-note')?.textContent;if(actual!==expected)errors.push(v.infinitive+' note');if([...document.querySelectorAll('.card-back p>span[lang=da]')].map(n=>n.textContent).join('|')!==[v.present,v.past,v.pastParticiple].join('|'))errors.push(v.infinitive+' forms');}currentIndex=saved;renderAll();return errors;},code);
   assert.deepEqual(failures,[]);
  }
  await select(f,'uk',width);await activate(f,'#wrong-btn');
  assert.match(await txt(f,'#sd-fb'),/Позначено як неправильне/);
  const timer=await f.evaluate(()=>({advanceTimer,currentIndex,wrongCount,flipped:document.querySelector('.flashcard').classList.contains('is-flipped')}));
  await select(f,'en',width);assert.deepEqual(await f.evaluate(()=>({advanceTimer,currentIndex,wrongCount,flipped:document.querySelector('.flashcard').classList.contains('is-flipped')})),timer);assert.match(await txt(f,'#sd-fb'),/Marked as incorrect/);
  assert.deepEqual(fErrors,[]);await f.close();n++;
 }
 console.log('PASS',n,'En/Et screenshot and locked state, all 150 EN/UK verb notes and Danish forms, active review timer');
}finally{await browser.close();}
