import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const fixtures=[
 [['køre','kører'],['hører','høre'],['fejrer','fejrer'],['lære','lære'],['styre','styrer'],['parkere','parkere'],['forklarer','forklarer'],['diskuterer','diskutere']],
 [['forklare','forklarer'],['afleverer','aflevere'],['diskuterer','diskuterer'],['notere','notere'],['studerer','studerer'],['repetere','repetere'],['kontrollere','kontrollerer'],['præsenterer','præsentere']],
 [['informere','informerer'],['sorterer','sortere'],['vurderer','vurderer'],['reservere','reservere'],['registrere','registrerer'],['organiserer','organisere'],['reparerer','reparerer'],['forbedre','forbedre']]
];
const get=(p,s)=>p.$eval(s,e=>e.textContent);
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
let total=0;
try {
  const entry=process.env.PORTABLE||'dist/nutids-r-vaerksted/index.html';
  for(const width of [360,1440]){
    const p=await browser.newPage(),errors=[],network=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())});
    await p.setViewport({width,height:800,isMobile:width===360,hasTouch:width===360});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(pathToFileURL(resolve(entry)).href,{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
    assert.equal(await p.$eval('html',e=>e.lang),'da');
    assert.equal(await p.$$eval('meta[name=robots]', es => es.some(e=>/noindex/i.test(e.content))), Boolean(process.env.PORTABLE));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),'https://sjovtdansk.dk/nutids-r-vaerksted/index.html');
    for(let m=0;m<3;m++)for(let mode=0;mode<4;mode++){
      await p.click(`#rounds button:nth-child(${m+1})`);
      assert.equal(await p.evaluate(()=>document.activeElement.id),'question');
      for(let i=0;i<8;i++){
        const [shown,correct]=fixtures[m][i], present=correct.endsWith('rer'), keep=shown===correct;
        assert.equal(await get(p,'#word'),shown);
        assert.equal(await p.$eval('#edit',e=>e.hidden),true);
        const proofGood=!(mode&1), editGood=!(mode&2);
        const selectProof=`#proof [data-form="${present===proofGood?'present':'inf'}"]`;
        const selectEdit=(keep===editGood?'#keep':'#change');
        if(m===0&&i===0&&mode===0){
          await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.parentElement.id),'proof');
          await p.focus(selectProof);await p.keyboard.press('Enter');
        }else await p.click(selectProof);
        const proof=await get(p,'#proof-feedback');
        assert.ok(proof.startsWith(proofGood?'Rigtigt.':'Ikke helt.'));
        assert.ok(proof.includes('Prøveordet er '+(present?'spiser':'spise')+'.'));
        assert.equal(await p.evaluate(()=>document.activeElement.id),'edit-title');
        await p.$eval('#proof button',b=>b.click());assert.equal(await get(p,'#proof-feedback'),proof);
        const state=await p.evaluate(()=>({fit:document.documentElement.scrollWidth<=innerWidth,targets:[...document.querySelectorAll('main button')].filter(e=>e.getClientRects().length).every(e=>e.offsetHeight>=44&&e.offsetWidth>=44)}));
        assert.ok(state.fit&&state.targets);
        assert.ok((await get(p,keep?'#keep':'#change')).includes(correct));
        if(m===0&&i===0&&mode===0){
          await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.id),'keep');
          await p.focus(selectEdit);await p.keyboard.press('Enter');
          if(process.env.SCREENSHOT)await p.screenshot({path:process.env.SCREENSHOT+'-'+width+'.png'});
        }else await p.click(selectEdit);
        const feedback=await get(p,'#edit-feedback');
        assert.ok(feedback.startsWith(editGood?'Rigtigt.':'Ikke helt.'));
        const fixed=await get(p,'#before')+correct+await get(p,'#after');
        assert.equal(await get(p,'#edit-feedback p:last-child'),fixed);
        assert.equal(await p.evaluate(()=>document.activeElement.id),'next');
        await p.$eval('#keep',b=>b.click());assert.equal(await get(p,'#edit-feedback'),feedback);
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        await p.click('#next');total+=2;
      }
      const expected=mode===0?16:mode===3?0:8;
      assert.equal(await get(p,'#score'),`${expected} af 16 point.`);
      assert.equal(await get(p,'#summary'),`${mode===0?8:0} af 8 sætninger med begge svar rigtige.`);
      assert.equal(await p.$eval('#retry',e=>e.hidden),mode===0);
      if(mode===1&&m===0){await p.click('#retry');assert.equal(await get(p,'#counter'),'Sætning 1 af 8');await p.click('#back');}
      else await p.click('#menu');
    }
    await p.click('#rounds button:nth-child(1)');
    for(let i=0;i<8;i++){
      const [shown,correct]=fixtures[0][i],present=correct.endsWith('rer'),keep=shown===correct;
      // Exactly one mistake is on the proof, with the edit still correct.
      await p.click(`#proof [data-form="${present!==(i===2)?'present':'inf'}"]`);
      await p.click(keep?'#keep':'#change');await p.click('#next');
    }
    assert.equal(await get(p,'#score'),'15 af 16 point.');
    await p.click('#retry');assert.equal(await get(p,'#counter'),'Sætning 1 af 1');
    assert.equal(await get(p,'#word'),fixtures[0][2][0]);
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
  console.log(`PASS: ${total} keyed step decisions across phone and desktop, feedback, focus, replay, correct indexing policy, no network/errors`);
} finally { await browser.close(); }
