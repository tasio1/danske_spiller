import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import puppeteer from 'puppeteer-core';
const root=resolve('dist');
const urls=[...fs.readFileSync(resolve(root,'index.html'),'utf8').matchAll(/url: "([^"]+)"/g)].map(m=>m[1]);
assert.equal(urls.length,25);
assert.equal(new Set(urls).size,25);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--allow-file-access-from-files']});
const errorsFor=p=>{const errors=[];p.on('pageerror',e=>errors.push(e.message));return errors;};
const go=async(p,u)=>{await p.goto(pathToFileURL(resolve(root,u)).href,{waitUntil:'load'});await p.waitForFunction(()=>window.Sjovt?.locale);};
let checks=0;
try{
 for(const width of [390,1440])for(const u of urls){
  const p=await browser.newPage(),errors=errorsFor(p);await p.setViewport({width,height:900});await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await go(p,u);
  assert.ok(await p.evaluate(()=>document.documentElement.hasAttribute('data-sd-locale-ready')),u+': game runtime did not register complete catalog');
  const titles={};
  for(const code of ['da','en','uk','pl']){
   await p.evaluate(c=>Sjovt.locale.set(c),code);
   assert.equal(await p.evaluate(()=>Sjovt.locale.get()),code);
   assert.equal(await p.evaluate(c=>Sjovt.locale.isReady(c),code),true,u+': no complete '+code+' catalog');
   assert.equal(await p.$eval('html',e=>e.dataset.sdUiLocale),code,u+': generated captions do not follow the locale');
   if(width===390)assert.ok(await p.$eval('.sd-flags',e=>e.getBoundingClientRect().left>innerWidth/2),u+': language chooser not at right edge');
   assert.equal(await p.$eval('.sd-game-locale-unavailable',e=>e.hidden),true,u+': unexpectedly unavailable');
   assert.equal(await p.$eval('html',e=>e.lang),'da',u+': Danish source language changed');
   assert.equal(await p.$$eval('.sd-flags-wide [aria-pressed=true]',ns=>ns[0]?.dataset.locale),code);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),u+' horizontal overflow at '+width+' '+code);
   titles[code]=await p.evaluate(()=>document.querySelector('h1')?.textContent.trim()||'');
  }
  assert.ok(titles.da&&titles.en&&titles.uk&&titles.pl,u+': missing title');
  assert.notEqual(titles.uk,titles.da,u+': Ukrainian game title is not localized');
  assert.notEqual(titles.en,titles.da,u+': English game title is not localized');
  assert.notEqual(titles.pl,titles.da,u+': Polish game title is not localized');
  assert.deepEqual(errors,[],u+': page exceptions');checks++;await p.close();
 }
 // Stale assets must not advertise a translated game or break Danish practice.
 for(const [u,blocked] of [
   ['./en-og-et/index.html','/en-og-et/locale.js'],
   ['./danish_flashcards/danish_flashcards_game/index.html','/danish_flashcards/danish_flashcards_game/locale.js'],
   ['./konjunktioner/konjunktioner.html','/konjunktioner/locale.js'],
   ['./magiske_verber.html','/shared/locales/magic-verbs.js']
 ]){
   const p=await browser.newPage(),errors=errorsFor(p);await p.setViewport({width:390,height:900});
   await p.setRequestInterception(true);p.on('request',r=>r.url().endsWith(blocked)?r.abort():r.continue());
   await go(p,u);await p.evaluate(()=>Sjovt.locale.set('uk'));
   assert.equal(await p.evaluate(()=>document.documentElement.hasAttribute('data-sd-locale-ready')),false,u+': falsely advertised missing catalog');
   assert.equal(await p.$eval('.sd-game-locale-unavailable',e=>e.hidden),false);
   assert.match(await p.$eval('.sd-game-locale-unavailable',e=>e.textContent),/Переклад.*недоступний/);
   await p.evaluate(()=>Sjovt.locale.set('pl'));
   assert.equal(await p.evaluate(()=>Sjovt.locale.isReady('pl')),false,u+': falsely advertised missing PL catalog');
   assert.equal(await p.$eval('.sd-game-locale-unavailable',e=>e.hidden),false);
   assert.equal(await p.$eval('.sd-game-locale-unavailable',e=>e.lang),'pl');
   assert.equal(await p.$eval('html',e=>e.dataset.sdUiLocale),'da');
   assert.deepEqual(errors,[],u+': missing asset crashes game');
   await p.close();checks++;
 }
 // Exact old pilot catalogue also must not be mistaken for complete support.
 const stale=await browser.newPage(),staleErrors=errorsFor(stale);await stale.setViewport({width:390,height:900});
 const oldLocale=fs.readFileSync(resolve('tests/fixtures/makker-locale-v1.js'),'utf8');
 await stale.setRequestInterception(true);stale.on('request',r=>r.url().endsWith('/faste-makkerpar/locale.js')?r.respond({status:200,contentType:'text/javascript;charset=utf-8',body:oldLocale}):r.continue());
 await go(stale,'./faste-makkerpar/index.html');await stale.evaluate(()=>Sjovt.locale.set('uk'));
 assert.equal(await stale.evaluate(()=>document.documentElement.hasAttribute('data-sd-locale-ready')),false);
 assert.equal(await stale.$eval('.sd-game-locale-unavailable',e=>e.hidden),false);
 await stale.evaluate(()=>Sjovt.locale.set('pl'));assert.equal(await stale.evaluate(()=>Sjovt.locale.isReady('pl')),false);assert.equal(await stale.$eval('.sd-game-locale-unavailable',e=>e.hidden),false);assert.deepEqual(staleErrors,[]);await stale.close();checks++;
 console.log('PASS',checks,'combined artifact game readiness, titles, flags, viewport and mixed-cache checks');
}finally{await browser.close();}
