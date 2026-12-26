import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
try {
 for(const width of [360,1440]){
  const p=await browser.newPage(),errors=[],network=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url());});
  await p.setViewport({width,height:844,isMobile:width===360,hasTouch:width===360});
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.goto(pathToFileURL(resolve(process.argv[2])).href,{waitUntil:'networkidle0'});
  await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
  assert.ok(await p.$eval('meta[name=robots]',e=>e.content.includes('noindex')));
  const selector='#locale-picker select';await p.select(selector,'uk');assert.match(await p.$eval('#intro-title',e=>e.textContent),/Слова/);
  await p.screenshot({path:'test-output/portable-uk-intro-'+width+'.png'});
  await p.click('#rounds button');const sentence=await p.$eval('#utterance',e=>e.textContent);
  const choices=await p.$$eval('#choices button',es=>es.map(e=>e.textContent));
  await p.select(selector,'en');assert.equal(await p.$eval('#utterance',e=>e.textContent),sentence);assert.deepEqual(await p.$$eval('#choices button',es=>es.map(e=>e.textContent)),choices);
  const correct=choices.indexOf('børste');assert.notEqual(correct,-1);
  await p.click('#choices button:nth-child('+(correct+1)+')');
  await p.select(selector,'uk');assert.match(await p.$eval('#feedback',e=>e.textContent),/Зуби чистять зубною щіткою/);
  await p.select(selector,'da');assert.match(await p.$eval('#feedback',e=>e.textContent),/^Rigtigt!/);
  assert.deepEqual(network,[]);assert.deepEqual(errors,[]);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.close();
 }
 console.log('PASS portable review: 360 and 1440 widths; all locales, Danish grading, noindex, no external requests/errors');
}finally{await browser.close();}
