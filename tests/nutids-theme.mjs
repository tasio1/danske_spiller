import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import puppeteer from 'puppeteer-core';
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox']});
const luminance=value=>{
  const c=value.match(/[\d.]+/g).slice(0,3).map(n=>Number(n)/255).map(n=>n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4);
  return c[0]*.2126+c[1]*.7152+c[2]*.0722;
};
const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
try{
 for(const target of ['dist/nutids-r-vaerksted/index.html',process.env.PORTABLE].filter(Boolean)){
  for(const mode of ['light','dark']){
   const p=await browser.newPage();
   await p.setViewport({width:360,height:800,isMobile:true,hasTouch:true});
   await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:mode},{name:'prefers-reduced-motion',value:'reduce'}]);
   await p.goto(pathToFileURL(resolve(target)).href,{waitUntil:'networkidle0'});
   await p.waitForFunction(()=>!document.querySelector('.sd-pre:not(.is-out)'));
   await p.click('#rounds button');
   const styles=await p.evaluate(()=>{const b=getComputedStyle(document.querySelector('#proof button')),body=getComputedStyle(document.body),panel=getComputedStyle(document.querySelector('#play')),mark=getComputedStyle(document.querySelector('#word'));return {case:b.textTransform,font:body.fontFamily,bg:body.backgroundColor,choice:[b.color,b.backgroundColor],panel:[panel.color,panel.backgroundColor],mark:[mark.color,mark.backgroundColor]}});
   assert.equal(styles.case,'none');
   assert.match(styles.font,/SD Mono/);
   assert.ok(mode==='dark'?luminance(styles.bg)<0.3:luminance(styles.bg)>0.3);
   assert.ok(ratio(...styles.choice)>=4.5);assert.ok(ratio(...styles.panel)>=4.5);assert.ok(ratio(...styles.mark)>=4.5);
   await p.click('#proof button');
   const disabled=await p.$eval('#proof button',b=>{const s=getComputedStyle(b);return [s.color,s.backgroundColor]});
   assert.ok(ratio(...disabled)>=4.5);
   console.log('PASS',target,mode,'contrast',ratio(...styles.choice).toFixed(2),ratio(...styles.panel).toFixed(2),ratio(...styles.mark).toFixed(2),ratio(...disabled).toFixed(2));
   await p.close();
  }
 }
}finally{await browser.close();}
