// Public metadata parity and adversarial mutations. No answer/dataset fixtures.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {generate,serialized,validateCatalog} from '../scripts/generate-agent-catalog.mjs';
import {runSchemaStatic} from './schema-static.mjs';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(ROOT,p),'utf8').replace(/\r\n/g,'\n');
const first=generate(ROOT),second=generate(ROOT);
assert.equal(serialized(first.catalog),serialized(second.catalog));
assert.equal(first.llms,second.llms);
assert.equal(read('catalog.json'),serialized(first.catalog),'catalog generation drift');
assert.equal(read('llms.txt'),first.llms,'llms generation drift');
const c=JSON.parse(read('catalog.json'));
validateCatalog(c,first.locs,first.catalog);
assert.equal(c.games.length,25);
assert.equal(c.games.reduce((n,g)=>n+g.relatedArticles.length,0),64,'released baseline associations');
assert.equal(new Set(c.games.flatMap(g=>g.relatedArticles.map(a=>a.url))).size,60,'released unique articles');
// The conjunction article is listed under both conjunction games in all four locales.
const ogFordiUrls=['da','en','uk','pl'].map(l=>'https://sjovtdansk.dk/'+(l==='en'?'':l+'/')+'blog/og-fordi-derfor/index.html');
for(const url of ogFordiUrls)for(const id of ['forbindeord','konjunktion-crush'])assert.ok(c.games.find(g=>g.id===id).relatedArticles.some(a=>a.url===url),'dual link '+id+' '+url);
assert.equal(new Set(c.games.map(g=>g.id)).size,25);
assert.equal(new Set(c.games.map(g=>g.url)).size,25);
assert.ok(c.games.every(g=>JSON.stringify(g.supportLanguages)===JSON.stringify(['da','en','uk','pl'])));
function mutated(label,change){
  const copy=structuredClone(c);change(copy);
  assert.throws(()=>validateCatalog(copy,first.locs,first.catalog),/./,label);
  console.log('PASS reject '+label);
}
mutated('missing game',x=>x.games.pop());
mutated('duplicate stable ID',x=>x.games[1].id=x.games[0].id);
mutated('duplicate game URL',x=>x.games[1].url=x.games[0].url);
mutated('incorrect CEFR',x=>x.games[0].cefr={min:'A1',max:'B2',label:'A1–B2'});
mutated('wrong exercise language',x=>x.games[0].exerciseLanguage='pl');
mutated('unverified support language',x=>x.games[0].supportLanguages.push('de'));
mutated('missing localized title',x=>delete x.games[0].title.uk);
mutated('mismatched UI display label',x=>x.games[0].title.pl='Nieprawidłowa nazwa');
mutated('broken URL',x=>x.games[0].url='https://sjovtdansk.dk/not-real.html');
mutated('nonpublic account URL',x=>x.games[0].wikiLinks.en='https://chatgpt.com/space/private');
mutated('same-host private route',x=>x.resources.wiki.da='https://sjovtdansk.dk/docs/internal.html');
mutated('unapproved public key',x=>x.games[0].answerKey=['not public']);
mutated('nested private field',x=>x.games[0].title.apiKey='secret');
mutated('top-level telemetry field',x=>x.telemetry={userId:'not public'});
mutated('hidden answer bank',x=>x.games[0].howToPlay.answer='not public');
mutated('incorrect related article link',x=>x.games.find(g=>g.relatedArticles.length).relatedArticles[0].url='https://example.com/');
mutated('duplicate related article',x=>{const a=x.games.find(g=>g.relatedArticles.length).relatedArticles;a[1]=a[0];});
mutated('coming-soon sentence-builder activity',x=>x.games.find(g=>g.id==='saetningsmaskinen').activities.push('Relative clauses'));
mutated('Danish–English exercise incorrectly returned Danish',x=>x.games.find(g=>g.id==='falske-venner').responseLanguage='da');
mutated('missing conjunction relation',x=>{const g=x.games.find(g=>g.id==='konjunktion-crush');g.relatedArticles=g.relatedArticles.filter(a=>a.url!==ogFordiUrls[2]);});
mutated('wrong third game duplicate',x=>x.games.find(g=>g.id==='kort-og-vej').relatedArticles.push({lang:'uk',url:ogFordiUrls[2],title:'Duplicate'}));
function sourceMutation(label,rel,change){
 const original=read(rel),replacement=change(original);assert.notEqual(original,replacement,label+' actually changed source');
 assert.throws(()=>generate(ROOT,{[rel]:replacement}),/./,label);
 console.log('PASS reject source '+label);
}
sourceMutation('noindex canonical game','kort-og-vej/index.html',s=>s.replace('<head>','<head><meta name="robots" content="noindex">'));
sourceMutation('reversed attribute order generic noindex','kort-og-vej/index.html',s=>s.replace('<head>','<head><meta content="noindex, follow" name="robots">'));
sourceMutation('named Googlebot noindex','kort-og-vej/index.html',s=>s.replace('<head>','<head><meta content="noindex" name="googlebot">'));
sourceMutation('named OAI search none and mixed-case attributes','kort-og-vej/index.html',s=>s.replace('<head>',"<head><META CONTENT='none' NAME='OAI-SearchBot'>"));
sourceMutation('unquoted relevant crawler noindex','kort-og-vej/index.html',s=>s.replace('<head>','<head><meta content=noindex name=bingbot>'));
sourceMutation('encoded noindex directive','kort-og-vej/index.html',s=>s.replace('<head>','<head><meta content="no&#105;ndex" name="robots">'));
sourceMutation('private sitemap route','sitemap.xml',s=>s.replace('</urlset>','<url><loc>https://sjovtdansk.dk/private/draft.html</loc></url></urlset>'));
sourceMutation('wrong wiki level','wiki/index.html',s=>s.replace('data-level="A1–A2"','data-level="B1–B2"'));
sourceMutation('wrong article language','uk/blog/telling-the-time/index.html',s=>s.replace('<html lang="uk"','<html lang="pl"'));
sourceMutation('unsafe article CTA','da/blog/telling-the-time/index.html',s=>s.replace('href="../../../tal-og-tid/index.html" data-blog-locale="da"','href="https://example.com/private" data-blog-locale="da"'));
sourceMutation('edited mode summary must be reviewed','en/wiki/index.html',s=>s.replace('Four activities are currently available:', 'Five activities are currently available:'));
sourceMutation('missing localized name','shared/sjovt.js',s=>s.replace('pl: "Mistrz duńskiego"','pl: ""'));
sourceMutation('missing support declaration','shared/home-locale.js',s=>s.replace('All 25 games offer support','Games may offer support'));
sourceMutation('missing reciprocal alternate','pl/wiki/index.html',s=>s.replace('hreflang="uk" href="https://sjovtdansk.dk/uk/wiki/index.html"','hreflang="zz" href="https://sjovtdansk.dk/uk/wiki/index.html"'));
sourceMutation('og-fordi CTA URL replaced in one locale','uk/blog/og-fordi-derfor/index.html',s=>s.replace(/(<div class="learner-cta">[\s\S]*?)konjunktioner\/konjunktioner\.html/,'$1kort-og-vej/index.html'));
// A consumer can find tasks without fetching a game, storing state or solving an exercise.
function candidate(goal,min,lang){
 return c.games.find(g=>g.cefr.min===min&&g.supportLanguages.includes(lang)&&
 [g.title.en,g.skill.en,g.description.en,...g.activities].join(' ').toLowerCase().includes(goal.toLowerCase()));
}
assert.equal(candidate('clock','A1','uk').id,'tal-og-tid');
assert.equal(candidate('present-tense -r','A2','pl').id,'nutids-r-vaerksted');
assert.equal(candidate('reading comprehension','B1','en').id,'laeseforstaaelse');
const falseFriends=c.games.find(g=>g.id==='falske-venner');
assert.equal(falseFriends.exerciseLanguage,'da');assert.equal(falseFriends.responseLanguage,'en');
assert.equal(falseFriends.relatedArticles.find(a=>a.lang==='pl').url,'https://sjovtdansk.dk/pl/blog/danish-english-false-friends/index.html');
assert.equal(candidate('clock','A1','uk').wikiLinks.uk,'https://sjovtdansk.dk/uk/wiki/index.html');
assert.equal(candidate('clock','A1','uk').relatedArticles.find(a=>a.lang==='uk').url,'https://sjovtdansk.dk/uk/blog/telling-the-time/index.html');
assert.equal(c.games.find(g=>g.id==='saetningsmaskinen').activities.length,4);
assert.match(c.games.find(g=>g.id==='laeseforstaaelse').overview.en,/not official examination papers/);
const llmsUrls=[...first.llms.matchAll(/\]\((https:[^)]+)\)/g)].map(m=>m[1]);
assert.deepEqual(llmsUrls.slice(0,25),c.games.map(g=>g.url));
assert.equal(new Set(llmsUrls).size,llmsUrls.length);
assert.ok(llmsUrls.every(u=>first.locs.has(u)||['https://sjovtdansk.dk/catalog.json','https://sjovtdansk.dk/sitemap.xml'].includes(u)));
assert.ok(!/(?:chatgpt\.com|github\.com\/tasio1|private editorial|api[_-]?key\s*[=:])/i.test(read('catalog.json')+first.llms));
assert.equal(read('robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: https://sjovtdansk.dk/sitemap.xml\n');
if(process.argv.includes('--dist')){
  const dist=path.resolve(ROOT,'dist');
  assert.equal(fs.readFileSync(path.join(dist,'catalog.json'),'utf8'),fs.readFileSync(path.join(ROOT,'catalog.json'),'utf8'));
  assert.equal(fs.readFileSync(path.join(dist,'llms.txt'),'utf8'),fs.readFileSync(path.join(ROOT,'llms.txt'),'utf8'));
  const manifest=read('dist.manifest').split('\n');
  for(const name of ['catalog.json','llms.txt'])assert.equal(manifest.filter(x=>x===name).length,1);
  assert.ok(!manifest.includes('scripts/generate-agent-catalog.mjs')&&!manifest.some(x=>x.startsWith('tests/')||x.startsWith('db/')),'private build inputs omitted');
  const packaged=generate(dist);
  assert.deepEqual(packaged.catalog,c,'dist source metadata parity');
  console.log('PASS exact staged public metadata and manifest, no private data');
}
runSchemaStatic(ROOT,{dist:process.argv.includes('--dist')});
console.log('PASS deterministic 25-game/60-article/64-link catalogue, 4 languages, closed fields, safe links, source mutation and consumer tasks');
