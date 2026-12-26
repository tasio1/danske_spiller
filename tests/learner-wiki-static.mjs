// Protected public learner guide parity and SEO; no private authoring data or links.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(ROOT,p),'utf8');
const fixture=JSON.parse(read('tests/fixtures/learner-wiki.json'));
const langs=['da','en','uk','pl'];
const SITE='https://sjovtdansk.dk/';
const route=l=>(l==='da'?'wiki/':l+'/wiki/')+'index.html';
const normalize=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const locs=new Set([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
assert.equal(fixture.games.length,25);
const home=read('index.html');
const array=home.match(/const games = \[([\s\S]*?)\n\];/)[1];
assert.deepEqual([...array.matchAll(/url: "\.\/([^"]+)"/g)].map(m=>m[1]),fixture.games.map(g=>g.link));
assert.deepEqual([...array.matchAll(/level: "([^"]+)"/g)].map(m=>m[1].replaceAll('–','-')),fixture.games.map(g=>g.level.replaceAll('–','-')));
assert.match(home,/<a data-learner-wiki href="wiki\/index\.html" lang="da" hreflang="da"/);
assert.ok(read('en/index.html').includes('href="wiki/index.html"'));
for(const lang of langs){
 const rel=route(lang),html=read(rel),file=path.join(ROOT,rel);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.equal(normalize(html.match(/<h1>([\s\S]*?)<\/h1>/)[1]),fixture.titles[lang]);
 assert.ok(html.includes('<html lang="'+lang+'"'));
 assert.ok(html.includes('<link rel="canonical" href="'+SITE+rel+'" />'));
 assert.ok(locs.has(SITE+rel));
 const alts=Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g)].map(m=>[m[1],m[2]]));
 assert.deepEqual(alts,Object.fromEntries([...langs,'x-default'].map(l=>[l,SITE+route(l==='x-default'?'da':l)])));
 const switchLinks=[...html.matchAll(/<a href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)" data-blog-locale="([^"]+)"/g)];
 assert.equal(switchLinks.length,4);
 for(const m of switchLinks){assert.equal(m[2],m[3]);assert.equal(m[3],m[4]);assert.equal(path.resolve(path.dirname(file),m[1]),path.resolve(ROOT,route(m[2])));}
 const gameBlocks=[...html.matchAll(/<article class="wiki-game" data-game="([^"]+)" data-level="([^"]+)">([\s\S]*?)<\/article>/g)];
 assert.equal(gameBlocks.length,25);
 for(const [i,m] of gameBlocks.entries()){
  const g=fixture.games[i];assert.equal(m[1],g.link);assert.equal(m[2],g.level);
  assert.equal(normalize(m[3].match(/class="wiki-game-name" lang="da">([^<]+)<\/span>/)[1]),g.name);
  assert.ok(m[3].match(/<p class="wiki-level">([\s\S]*?)<\/p>/)[1].includes(g.level));
  const game=m[3].match(/<a class="wiki-game-link sd-btn" href="([^"]+)" data-blog-locale="([^"]+)"/);
  assert.ok(game);assert.equal(game[2],lang);assert.equal(path.resolve(path.dirname(file),game[1]),path.resolve(ROOT,g.link));assert.ok(fs.existsSync(path.resolve(ROOT,g.link)));
 }
 const copy=html.match(/<div class="wiki-public-copy">([\s\S]*?)<\/div><\/main>/)[1].replace(/<nav class="wiki-jump"[\s\S]*?<\/nav>/,'');
 const digest=createHash('sha256').update(normalize(copy),'utf8').digest('hex');
 assert.equal(digest,fixture.hashes[lang],rel+': exact public approved source text');
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
 assert.equal(schema.inLanguage,lang);assert.equal(schema.mainEntity.numberOfItems,25);assert.deepEqual(schema.mainEntity.itemListElement.map(item=>item.url),fixture.games.map(g=>SITE+g.link));
 assert.equal((html.match(/<h2 id="level-/g)||[]).length,4);
 assert.ok(!/chatgpt\.com|private editorial appendix|private review draft|private localization plan|Приватна чернетка|Privat redaktionelt udkast|Prywatny szkic/i.test(html));
 for(const m of html.matchAll(/(?:href|src)="([^"#:]+)"/g)){assert.ok(fs.existsSync(path.resolve(path.dirname(file),m[1].split('?')[0])),rel+': broken '+m[1]);}
 console.log('PASS',rel,'25 exact names, levels, game links, approved source digest, canonical + alternates, no private text');
}
console.log('PASS four public learner guides (100 ordered game entries)');
