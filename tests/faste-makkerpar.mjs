import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const fixtures=[['børste','lægge','hænge','rede','smøre','vaske'],['stille','række','tage','slå','aflevere','lære'],['holde','give','tage','holde','lægge','overholde']];
const examples=[['børste tænder','lægge tøjet sammen','hænge vasketøjet op','rede sengen','smøre en madpakke','vaske op'],['stille et spørgsmål','række hånden op','tage noter','slå ordet op','aflevere min opgave','lære teksten udenad'],['holde et møde','give besked','tage hendes vagt','holde en tale','lægge en plan','overholde fristen']];
const selectors=(i)=>`#choices button:nth-child(${i+1})`;
const get=(p,s)=>p.$eval(s,e=>e.textContent);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
let total=0;
try {
  const entry=process.env.PORTABLE || 'dist/faste-makkerpar/index.html';
  for(const width of [360,1440]){
    const p=await browser.newPage(),errors=[],network=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
    await p.setViewport({width,height:800,isMobile:width===360,hasTouch:width===360});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(pathToFileURL(resolve(entry)).href,{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
    assert.equal(await p.$eval('html',e=>e.lang),'da');
    assert.equal(await p.$$eval('meta[name=robots]', es => es.some(e=>/noindex/i.test(e.content))), Boolean(process.env.PORTABLE));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),'https://sjovtdansk.dk/faste-makkerpar/index.html');
    for(let m=0;m<3;m++)for(let mode=0;mode<3;mode++){
      await p.click(`#rounds button:nth-child(${m+1})`);
      assert.equal(await p.evaluate(()=>document.activeElement.id),'question');
      for(let i=0;i<6;i++){
        const expected=fixtures[m][i], reply=examples[m][i];
        const state=await p.evaluate(()=>({choices:[...document.querySelectorAll('#choices button')].map(e=>e.textContent),fit:document.documentElement.scrollWidth<=innerWidth,targets:[...document.querySelectorAll('main button')].filter(e=>e.getClientRects().length).every(e=>e.offsetHeight>=44&&e.offsetWidth>=44)}));
        assert.ok(state.fit && state.targets);
        assert.equal(new Set(state.choices).size,3);
        const sentence=await get(p,'#utterance'); assert.equal(sentence.split('___').length,2);
        const right=state.choices.indexOf(expected);assert.notEqual(right,-1);
        assert.equal(right,(3-(i+1+m)%3)%3);
        const others=state.choices.map((_x,j)=>j).filter(j=>j!==right);
        const target=mode===0?right:others[mode-1];
        if(m===0&&i===0&&mode===0){
          await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.parentElement.id),'choices');
          await p.click('#help summary');assert.equal(await p.$eval('#help',e=>e.open),true);
          await p.focus(selectors(target));await p.keyboard.press('Enter');
          if(process.env.SCREENSHOT) await p.screenshot({path:process.env.SCREENSHOT+'-'+width+'.png'});
        } else await p.click(selectors(target));
        const feedback=await get(p,'#feedback');
        assert.ok(feedback.startsWith(mode===0?'Rigtigt!':'Ikke helt.'));
        assert.ok(feedback.includes(reply)); assert.ok(feedback.includes(sentence.replace('___',expected)));
        if(mode!==0)assert.ok(feedback.includes(expected));
        assert.equal(await p.evaluate(()=>document.activeElement.id),'next');
        await p.$eval(selectors((target+1)%3),b=>b.click());assert.equal(await get(p,'#feedback'),feedback);
        assert.equal(await p.$eval('#feedback',e=>e.getAttribute('aria-live')),'polite');
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        await p.click('#next');total++;
      }
      assert.equal(await get(p,'#score'),mode===0?'6 af 6 rigtige.':'0 af 6 rigtige.');
      assert.equal(await p.$eval('#retry',e=>e.hidden),mode===0);
      if(mode===1&&m===0){await p.click('#retry');assert.equal(await get(p,'#counter'),'Opgave 1 af 6');await p.click('#back');}
      else await p.click('#menu');
    }
    await p.click('#rounds button:nth-child(1)');
    for(let i=0;i<6;i++){
      const n=await p.$$eval('#choices button',(bs,{word,i})=>bs.findIndex(b=>i===2?b.textContent!==word:b.textContent===word),{word:fixtures[0][i],i});
      await p.click(selectors(n));await p.click('#next');
    }
    assert.equal(await get(p,'#score'),'5 af 6 rigtige.');
    await p.click('#retry');assert.equal(await get(p,'#counter'),'Opgave 1 af 1');
    assert.equal(await get(p,'#question'),'Vaskedag');
    assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
    await p.close();
  }
  if(!process.env.PORTABLE){
    const p=await browser.newPage();await p.setRequestInterception(true);
    p.on('request',r=>r.url().endsWith('/data.js')?r.abort():r.continue());
    await p.goto(pathToFileURL(resolve(entry)).href,{waitUntil:'networkidle0'});
    assert.equal(await p.$eval('#unavailable',e=>e.hidden),false);
    assert.equal((await p.$$('#rounds button')).length,0);
    await p.close();
  }
  console.log(`PASS: ${total} keyed answer checks across phone and desktop, feedback, focus, replay, correct indexing policy, no network/errors`);
} finally { await browser.close(); }
