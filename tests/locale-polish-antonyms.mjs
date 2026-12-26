import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';
import {launch,openGame,hasHorizontalOverflow} from './lib/harness.mjs';
const root=process.env.SJOVT_TEST_ROOT||'dist';
const game=root+'/danish-antonyms-game.html';
const src=fs.readFileSync(game,'utf8').replace(/\r\n/g,'\n');
const fragment=src.slice(src.indexOf('const ANTONYMS ='),src.indexOf('/* The 12 categories'));
assert.equal(crypto.createHash('sha256').update(fragment).digest('hex'),'85f012f915c3d1bf3706f9785adf965745a2a8c5baf0b235af8b53a4e3a96016','assessed corpus identical to baseline');
const data=vm.runInNewContext(fragment+';ANTONYMS');assert.equal(data.length,316);
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(root+'/shared/locales/antonyms.js','utf8'),ctx);const cat=ctx.window.AntonymsLocale;
for(const lang of ['en','pl']){assert.deepEqual(Object.keys(cat[lang].messages).sort(),Object.keys(cat.da.messages).sort());for(const [k,v] of Object.entries(cat[lang].messages)){assert.ok(v.trim(),lang+': '+k);assert.deepEqual((v.match(/\{\w+\}/g)||[]).sort(),(cat.da.messages[k].match(/\{\w+\}/g)||[]).sort(),lang+': '+k);}}
async function selectPolishTest(p,c){return p.evaluate(c=>Sjovt.locale.set(c),c);}
const b=await launch();const read=(p,sel)=>p.$eval(sel,e=>e.textContent.trim());const locale=selectPolishTest;
const snap=p=>p.evaluate(()=>({mode:session?.mode,asked:session?.asked,correct:session?.askedCorrect,streak:session?.runStreak,pool:session?.pool.map(keyOf),choices:[...document.querySelectorAll('#opts .option,#playArea .match-item')].map(e=>[e.textContent,e.className,e.disabled]),input:document.querySelector('#answerInput')?.value,word:document.querySelector('#playArea .word')?.textContent,progress:localStorage.getItem('modsat_danish_antonyms_v1')}));
const activate=async(p,sel)=>{await p.waitForSelector(sel,{visible:true});await p.$eval(sel,e=>e.click());};const launchModeUI=(p,i)=>activate(p,'#modeGrid button:nth-child('+i+')');
try{
 for(const v of ['small','mobile','desktop'])for(const theme of ['light','dark']){
  const {page:p,issues}=await openGame(b,game,{viewport:v,colorScheme:theme,reducedMotion:true,init:()=>{localStorage.removeItem('modsat_danish_antonyms_v1');localStorage.setItem('sd.locale.v1','da');}});
  await locale(p,'pl');assert.equal(await read(p,'#antBrand'),cat.pl.messages.brand);assert.equal(await read(p,'#modeGrid .mode-btn:nth-child(1) .t'),cat.pl.messages.mode_choice_t);assert.ok(!(await hasHorizontalOverflow(p)));
  await launchModeUI(p,1);const q=await snap(p);await locale(p,'en');assert.equal(await read(p,'#playArea .label'),cat.en.messages.choicePrompt);assert.deepEqual(await snap(p),q);
  await p.focus('#opts .option');await p.keyboard.press('Enter');const after=await snap(p);await locale(p,'pl');assert.deepEqual(await snap(p),after);assert.ok((await read(p,'.feedback .explain')).includes(cat.pl.messages.opposite));assert.equal(await read(p,'#nextBtn'),cat.pl.messages.next);assert.ok(!(await hasHorizontalOverflow(p)));await activate(p,'#quitPlay');
  await launchModeUI(p,4);await p.type('#answerInput','test');const typed=await snap(p);await locale(p,'en');assert.deepEqual(await snap(p),typed);assert.equal(await p.$eval('#answerInput',e=>e.placeholder),cat.en.messages.placeholder);await p.keyboard.press('Enter');assert.ok(await p.$('.feedback'));await activate(p,'#quitPlay');
  await launchModeUI(p,2);await p.click('#colL .match-item');const selected=await snap(p);await locale(p,'pl');assert.deepEqual(await snap(p),selected);assert.equal(await read(p,'#playArea .label'),cat.pl.messages.matchPrompt);await activate(p,'#quitPlay');
  await launchModeUI(p,3);const cue=await snap(p);await locale(p,'en');assert.deepEqual(await snap(p),cue);assert.equal(await read(p,'#playArea .sub'),cat.en.messages.englishMeaning);await activate(p,'#quitPlay');
  await launchModeUI(p,7);await p.click('#categoryPills .pill:first-child');await locale(p,'pl');assert.ok((await read(p,'#categoryPills .pill:first-child')).includes(cat.pl.messages.cat_Size));assert.equal(await p.$eval('#categoryPills .pill:first-child',e=>e.classList.contains('active')),true);await activate(p,'#startCategory');assert.equal(await p.evaluate(()=>session.opts.category),'Size');await activate(p,'#quitPlay');
  await launchModeUI(p,8);await p.click('#difficultyPills .pill:nth-child(2)');await locale(p,'en');assert.equal(await read(p,'#difficultyPills .pill:nth-child(2)'),cat.en.messages.diff_Medium);assert.equal(await p.$eval('#difficultyPills .pill:nth-child(2)',e=>e.classList.contains('active')),true);await activate(p,'#startDifficulty');assert.equal(await p.evaluate(()=>session.opts.difficulty),'Medium');await activate(p,'#quitPlay');
  await launchModeUI(p,6);assert.equal(await read(p,'#screen-review h2'),cat.en.messages.review);await locale(p,'pl');assert.equal(await read(p,'#practiceWeak'),cat.pl.messages.practiceWeak);await activate(p,'#screen-review [data-back]');
  await launchModeUI(p,5);const timer=await p.evaluate(()=>session.timeLeft);await locale(p,'en');assert.equal(await p.evaluate(()=>session.mode),'speed');assert.ok(await p.evaluate(()=>session.timeLeft)<=timer);await activate(p,'#quitPlay');
  await activate(p,'#navSettings');assert.equal(await read(p,'#screen-settings h2'),cat.en.messages.settings);await locale(p,'pl');assert.equal(await read(p,'#screen-settings .toggle-row:first-of-type .t'),cat.pl.messages.examples);await activate(p,'#screen-settings [data-back]');await locale(p,'da');assert.equal(await read(p,'#antBrand'),cat.da.messages.brand);assert.deepEqual(issues.filter(x=>x.startsWith('pageerror:')),[]);await p.close();console.log('PASS',v,theme,'all eight modes, keyboard, in-progress state, settings, category/difficulty');
 }
 const {page:p,issues}=await openGame(b,game,{viewport:'mobile',reducedMotion:true,init:()=>{localStorage.removeItem('modsat_danish_antonyms_v1');localStorage.setItem('sd.locale.v1','en');}});
 await launchModeUI(p,1);for(let i=0;i<10;i++){await activate(p,'#opts .option');await activate(p,'#nextBtn');}
 assert.ok((await read(p,'#sumScore')).includes('correct'));const result=await snap(p);await locale(p,'pl');assert.ok((await read(p,'#sumScore')).includes(cat.pl.messages.summaryScore.split('{n}')[0].trim()));assert.deepEqual(await snap(p),result);assert.deepEqual(issues.filter(x=>x.startsWith('pageerror:')),[]);await p.close();console.log('PASS actual 10-question summary and exact 316-pair corpus');
} finally {await b.close();}
