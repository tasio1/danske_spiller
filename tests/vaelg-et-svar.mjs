import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const fixtures=[
  ['Kan du sige det igen?','Hvad betyder madpakke?','Kan du stave Egevej for mig?','Hvor står automaten? Kan du vise mig det?','Hvad er grovbrød?','Kan du forklare det lidt langsommere?'],
  ['Hvad betyder to og to her?','Hvordan staver man Nanna?','Hvilken side sagde du?','Hvad er et udsagnsord?','Kan du forklare det med andre ord?','Hvad tid sagde du?'],
  ['Hvad betyder frist?','Kan du stave toft?','Hvad skal jeg trykke på til sidst?','Hvad er et depot?','Så jeg skal møde klokken 7.30, ikke?','Vil du sige det lidt langsommere?']
];
const examples=[
 ['Ja. Bussen kører kun til stationen i dag.','Det er mad, som man tager med hjemmefra.','Ja, E-g-e-v-e-j.','Selvfølgelig. Den står lige ved indgangen.','Det er brød med groft mel eller hele korn.','Ja. Først går du ligeud. Så drejer du til venstre.'],
 ['Det betyder, at I skal arbejde sammen med én anden.','N-a-n-n-a.','Side 14.','Et udsagnsord fortæller ofte, hvad nogen gør, for eksempel læser.','Ja. Først ser vi, om vores svar er ens. Så retter vi dem.','Klokken fire.'],
 ['Det er det sidste tidspunkt, hvor noget skal være færdigt.','T-o-f-t.','På Start.','Det er et rum, hvor vi opbevarer ting.','Ja, præcis. Klokken 7.30.','Ja. Først sorterer vi papiret. Så lægger vi det i mapperne.']
];
const selectors=(i)=>`#choices button:nth-child(${i+1})`;
const get=(p,s)=>p.$eval(s,e=>e.textContent);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
let total=0;
try {
  const entry=process.env.PORTABLE || 'dist/vaelg-et-svar/index.html';
  for(const width of [360,1440]){
    const p=await browser.newPage(),errors=[],network=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
    await p.setViewport({width,height:800,isMobile:width===360,hasTouch:width===360});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(pathToFileURL(resolve(entry)).href,{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
    assert.equal(await p.$eval('html',e=>e.lang),'da');
    assert.equal(await p.$$eval('meta[name=robots]', es => es.some(e=>/noindex/i.test(e.content))), Boolean(process.env.PORTABLE));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),'https://sjovtdansk.dk/vaelg-et-svar/index.html');
    for(let m=0;m<3;m++)for(let mode=0;mode<3;mode++){
      await p.click(`#rounds button:nth-child(${m+1})`);
      assert.equal(await p.evaluate(()=>document.activeElement.id),'question');
      for(let i=0;i<6;i++){
        const expected=fixtures[m][i], reply=examples[m][i];
        const state=await p.evaluate(()=>({choices:[...document.querySelectorAll('#choices button')].map(e=>e.textContent),fit:document.documentElement.scrollWidth<=innerWidth,targets:[...document.querySelectorAll('main button')].filter(e=>e.getClientRects().length).every(e=>e.offsetHeight>=44&&e.offsetWidth>=44)}));
        assert.ok(state.fit && state.targets);
        assert.equal(new Set(state.choices).size,3);
        assert.ok((await get(p,'#goal')).startsWith('Din opgave: '));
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
        assert.ok(feedback.includes(reply));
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
    assert.equal(await get(p,'#question'),'Hos en ny nabo');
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
