import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const folder = new URL('../shared/explainer/',import.meta.url);
let locale='da';
const window={Sjovt:{locale:{get:()=>locale}}};
vm.runInNewContext(fs.readFileSync(new URL('explainer.js',folder),'utf8'),{window});
const {translate,hasTranslation} = window.Explainer;
const scenes=fs.readdirSync(new URL('scenes/',folder)).filter(f=>f.endsWith('.scene.js'));
assert.equal(scenes.length,35);
let count=0;
for(const file of scenes){
  const sceneContext={window:{}};
  vm.runInNewContext(fs.readFileSync(new URL('scenes/'+file,folder),'utf8'),sceneContext);
  const scene=sceneContext.window.EXPLAINER_SCENE;
  for(const copy of [scene.title,...scene.steps.flatMap(step=>[...(step.lines||[]), ...(step.label?[step.label]:[])])]){
    assert.ok(hasTranslation(copy),file+': missing '+copy);
    locale='da';assert.equal(translate(copy),copy);
    for(const code of ['en','uk']){locale=code;assert.ok(translate(copy).trim(),file+': empty '+copy);}
    count++;
  }
}
for(const code of ['en','uk']){
  locale=code; assert.equal(translate('en bil → bilen'),'en bil → bilen');
  assert.equal(translate('Jeg spiser ikke kage'),'Jeg spiser ikke kage');
  assert.notEqual(translate('Ordet bestemmer en/et'),'Ordet bestemmer en/et');
  assert.notEqual(translate('Næste trin'),'Næste trin');
}
console.log('PASS',scenes.length,'scenes,',count,'explicit title/rule/label occurrences and two-language support; Danish examples preserved');
