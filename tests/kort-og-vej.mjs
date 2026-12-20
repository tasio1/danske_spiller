import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const key=[[2,6,7,1,3,5],[8,6,5,1,3,1],[0,8,5,3,7,1]];
const file=s=>pathToFileURL(resolve(s)).href;
const get=(p,s)=>p.$eval(s,e=>e.textContent);
try {
  for(const [width,entry] of [[1440,'dist/kort-og-vej/index.html'],[360,'dist/kort-og-vej/index.html']]) {
    const p=await browser.newPage(), issues=[], outgoing=[];
    p.on('pageerror',e=>issues.push(e.message));
    p.on('request',r=>{if(/^https?:/.test(r.url())) outgoing.push(r.url())});
    await p.setViewport({width,height:850,isMobile:width<500,hasTouch:width<500});
    await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:width===360?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await p.goto(file(entry),{waitUntil:'networkidle0'});
    await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
    assert.equal(await p.$eval('html',e=>e.lang),'da');
    assert.ok(!await p.$('meta[name=robots][content*=noindex]'));
    assert.equal(await p.$eval('link[rel=canonical]',e=>e.href),'https://sjovtdansk.dk/kort-og-vej/index.html');
    for(let m=0;m<3;m++) {
      const maps=await p.$$('#maps button'); await maps[m].click();
      assert.equal(await p.evaluate(()=>document.activeElement.id),'question');
      for(let i=0;i<6;i++) {
        const d=await p.evaluate(()=>({names:[...document.querySelectorAll('#grid td')].map(e=>e.firstChild.textContent),choices:[...document.querySelectorAll('#choices button')].map(e=>e.textContent),cols:document.querySelectorAll('th[scope=col]').length,rows:document.querySelectorAll('th[scope=row]').length,fit:document.documentElement.scrollWidth<=innerWidth,targets:[...document.querySelectorAll('main button')].filter(e=>e.getClientRects().length).every(e=>e.offsetHeight>=44&&e.offsetWidth>=44)}));
        assert.equal(d.names.length,9);assert.equal(d.cols,4);assert.equal(d.rows,3);assert.ok(d.fit);assert.ok(d.targets);
        assert.equal(new Set(d.choices).size,3);
        const expected=d.names[key[m][i]], correct=d.choices.indexOf(expected);assert.notEqual(correct,-1);
        const choices=await p.$$('#choices button');
        if(m===0&&i===0) {
          await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement.parentElement.id),'choices');
          await p.click('#help summary');assert.equal(await p.$eval('#help',e=>e.open),true);
          const wrong=choices[(correct+1)%3];await wrong.focus();await p.keyboard.press('Enter');
          assert.match(await get(p,'#feedback'),/^Ikke helt/);
          await choices[correct].focus();await p.keyboard.press('Enter');
          assert.match(await get(p,'#feedback'),/^Ikke helt/);
        } else {
          await choices[correct].click();assert.match(await get(p,'#feedback'),/^Rigtigt/);
        }
        assert.ok((await get(p,'#feedback')).includes('Du ender ved '+expected+'.'));
        await p.click('#next');
      }
      assert.equal(await get(p,'#score'),'Du fandt vej i '+(m===0?5:6)+' af 6 opgaver.');
      if(m===0){
        await p.click('#retry');assert.match(await get(p,'#counter'),/^1 \/ 1/);
        const opts=await p.$$('#choices button');
        for(const b of opts)if((await b.evaluate(e=>e.textContent))==='biblioteket'){await b.click();break;}
        await p.click('#next');assert.match(await get(p,'#score'),/1 af 1/);
        assert.ok(await p.$eval('#retry',e=>e.hidden));
      }
      await p.click('#menu');
    }
    assert.deepEqual(issues,[]);assert.deepEqual(outgoing,[]);
    console.log('PASS '+width+'px '+entry+': 18 keyed routes, wrong answer, keyboard, replay, table, layout and offline requests');
    await p.close();
  }
} finally {await browser.close();}
