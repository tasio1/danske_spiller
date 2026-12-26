import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
const fixtures=[
 ['danske-phraser/dansk-mester.html','opt correct','::after','CORRECT','ПРАВИЛЬНО'],
 ['danske-phraser/dansk-mester.html','match-cell sel','::after','SELECTED','ОБРАНО'],
 ['forbindenor/Forbindenor.html','opt wrong','::after','INCORRECT','НЕПРАВИЛЬНО'],
 ['idiomjaeger.html','choice correct','::after','CORRECT','ПРАВИЛЬНО'],
 ['ordstilling-detektiv/index.html','answer empty','::before','Tap the words','Натискай слова'],
 ['ordstilling-detektiv/index.html','answer no','::after','INCORRECT','НЕПРАВИЛЬНО'],
 ['pronomenmysteriet/index.html','card','::before','CASE FILE','СПРАВА'],
 ['pronomenmysteriet/index.html','slip','::before','VERDICT','ВЕРДИКТ'],
 ['tidsmaskinen/index.html','slip','::before','FIX THE TIME','ВИПРАВ ЧАС'],
 ['tal-og-tid/index.html','opt clockopt chosen-correct','::after','correct','правильно'],
 ['danish-antonyms-game.html','timer','::before','TIME','ЧАС'],
 ['laeseforstaaelse/index.html','lf-fb-box','::before','Not correct','Неправильно']
];
try{
 const polish=['POPRAWNIE','WYBRANO','NIEPOPRAWNIE','POPRAWNIE','Wybierz poniżej słowa we właściwej kolejności.','NIEPOPRAWNIE','AKTA SPRAWY','WERDYKT','POPRAW CZAS','poprawnie','CZAS','Niepoprawnie'];
 for(const [i,[route,cls,pseudo,en,uk]] of fixtures.entries()){
  const p=await browser.newPage();await p.goto(pathToFileURL(resolve(root,route)).href,{waitUntil:'load'});
  assert.ok(await p.evaluate(()=>document.documentElement.hasAttribute('data-sd-locale-ready')),route+' not ready');
  const actual=await p.evaluate(({cls,pseudo})=>{
   const probe=document.createElement('span');probe.className=cls;document.body.appendChild(probe);
   Sjovt.locale.set('en');const en=getComputedStyle(probe,pseudo).content;
   Sjovt.locale.set('uk');const uk=getComputedStyle(probe,pseudo).content;
   Sjovt.locale.set('pl');const pl=getComputedStyle(probe,pseudo).content;
   probe.remove();return {en,uk,pl};
  },{cls,pseudo});
  assert.ok(actual.en.includes(en),route+' '+cls+' '+actual.en);
  assert.ok(actual.uk.includes(uk),route+' '+cls+' '+actual.uk);
  assert.ok(actual.pl.includes(polish[i]),route+' '+cls+' '+actual.pl);
  await p.close();
 }
 console.log('PASS',fixtures.length,'theme-generated captions in English, Ukrainian and Polish');
}finally{await browser.close();}
