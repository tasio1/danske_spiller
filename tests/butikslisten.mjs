import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const fixtures=[
  ['2 poser æbler','2 kg gulerødder','3 bakker jordbær','2 kg kartofler','2 bundter forårsløg','2 bakker cherrytomater'],
  ['2 pakker smør','2 L mælk','2 pakker ost','3 bægre yoghurt','2 flasker kærnemælk','250 mL fløde'],
  ['2 poser ris','3 dåser majs','2 poser kaffe','2 glas marmelade','2 L æblejuice','4 pakker knækbrød']
];
const selector=(i)=>`#choices button:nth-child(${i+1})`;
const get=(p,s)=>p.$eval(s,e=>e.textContent);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
let total=0;
try {
  const targets=process.env.PORTABLE ? [[360,process.env.PORTABLE],[1440,process.env.PORTABLE]] : [[360,'dist/butikslisten/index.html'],[1440,'dist/butikslisten/index.html']];
  for (const [width,entry] of targets) {
    const p=await browser.newPage(), errors=[], network=[];
    p.on('pageerror',e=>errors.push(e.message)); p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
    await p.setViewport({width,height:800,isMobile:width===360,hasTouch:width===360});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(pathToFileURL(resolve(entry)).href,{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
    assert.equal(await p.$eval('html',e=>e.lang),'da');
    assert.equal(await p.$$eval('meta[name=robots]', es => es.some(e=>/noindex/i.test(e.content))), Boolean(process.env.PORTABLE));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),'https://sjovtdansk.dk/butikslisten/index.html');
    for(let m=0;m<3;m++) for(let mode=-1;mode<3;mode++) {
      await p.click(`#aisles button:nth-child(${m+1})`);
      assert.equal(await p.evaluate(()=>document.activeElement.id),'question');
      for (let i=0;i<6;i++) {
        const expected=fixtures[m][i], fields=expected.split(' ');
        assert.equal(await get(p,'#shopping'),expected);
        const state=await p.evaluate(()=>({choices:[...document.querySelectorAll('#choices button')].map(e=>e.textContent),fit:document.documentElement.scrollWidth<=innerWidth,targets:[...document.querySelectorAll('#choices button')].every(e=>e.offsetHeight>=44&&e.offsetWidth>=44)}));
        assert.ok(state.fit && state.targets);
        assert.equal(new Set(state.choices).size,4);
        const mismatches=state.choices.map(ch=>[...fields.keys()].filter(j=>ch.split(' ')[j]!==fields[j]));
        assert.deepEqual(mismatches.map(a=>a.length).sort(),[0,1,1,1]);
        const target=mismatches.findIndex(a=>mode===-1?a.length===0:a.length===1 && a[0]===mode);
        assert.ok(target>=0);
        if(m===0 && i===0 && mode===-1) {
          await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.parentElement.id),'choices');
          await p.click('#help summary');assert.equal(await p.$eval('#help',e=>e.open),true);
          await p.focus(selector(target));await p.keyboard.press('Enter');
        } else await p.click(selector(target));
        const feedback=await get(p,'#feedback');
        assert.equal(feedback,mode===-1?`Rigtigt: ${expected}.`:`${['Tallet','Enheden','Varen'][mode]} passer ikke. Der står ${expected} på listen.`);
        assert.equal(await p.evaluate(()=>document.activeElement.id),'next');
        await p.$eval(selector((target+1)%4),b=>b.click());
        assert.equal(await get(p,'#feedback'),feedback);
        assert.equal(await p.$eval('#feedback',e=>e.getAttribute('role')),'status');
        await p.click('#next');total++;
      }
      assert.equal(await get(p,'#score'),mode===-1?'6 af 6 rigtige.':'0 af 6 rigtige.');
      assert.equal(await p.$eval('#retry',e=>e.hidden),mode===-1);
      if(mode===0&&m===0){await p.click('#retry');assert.equal(await get(p,'#shopping'),fixtures[m][0]);await p.click('#back');}
      else await p.click('#menu');
    }
    await p.click('#aisles button:nth-child(1)');
    for(let i=0;i<6;i++){
      const n=await p.$$eval('#choices button',(bs,{word,i})=>bs.findIndex(b=>i===2?b.textContent!==word:b.textContent===word),{word:fixtures[0][i],i});
      await p.click(selector(n));await p.click('#next');
    }
    assert.equal(await get(p,'#score'),'5 af 6 rigtige.');
    await p.click('#retry');assert.equal(await get(p,'#counter'),'Opgave 1 af 1');
    assert.equal(await get(p,'#shopping'),fixtures[0][2]);
    assert.deepEqual(errors,[]); assert.deepEqual(network,[]);
    await p.close();
  }
  console.log(`PASS: ${total} keyed answer checks across phone and desktop, plus focus, replay, correct indexing policy, no network/errors`);
} finally { await browser.close(); }
