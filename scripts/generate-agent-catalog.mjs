// Public metadata generator: intentionally only reads public presentation sources.
// No eval, no content database, no assessment fixture, no private paths.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const SITE='https://sjovtdansk.dk/';
const LANGS=['da','en','uk','pl'];
const CEFR=['A1','A2','B1','B2','C1','C2'];
// Public stable IDs are semantic and independent of ordering/build-database IDs.
const GAME_IDS=Object.freeze({
  'danske-phraser/dansk-mester.html':'dansk-mester','en-og-et/index.html':'en-og-et',
  'kort-og-vej/index.html':'kort-og-vej','beskedjagten/index.html':'beskedjagten',
  'butikslisten/index.html':'butikslisten','tal-og-tid/index.html':'tal-og-tid',
  'boejningsvaerkstedet/index.html':'boejningsvaerkstedet','vaelg-et-svar/index.html':'vaelg-et-svar',
  'danish_flashcards/danish_flashcards_game/index.html':'verb-glosekort','magiske_verber.html':'magiske-verber',
  'dansk-praepositioner.html':'praepositionsmester','sammensatte-ord/index.html':'sammensatte-ord',
  'faste-makkerpar/index.html':'faste-makkerpar','nutids-r-vaerksted/index.html':'nutids-r-vaerksted',
  'falske-venner/index.html':'falske-venner','pronomenmysteriet/index.html':'pronomenmysteriet',
  'tidsmaskinen/index.html':'tidsmaskinen','saetningsmaskinen/index.html':'saetningsmaskinen',
  'konjunktioner/konjunktioner.html':'konjunktion-crush','forbindenor/Forbindenor.html':'forbindeord',
  'danish-antonyms-game.html':'danske-antonymer','ordstilling-detektiv/index.html':'ordstillingsdetektiven',
  'adverbs.html':'adverbier-og-bindeord','laeseforstaaelse/index.html':'laeseforstaaelse',
  'idiomjaeger.html':'idiomjaegeren'
});
// Descriptions of actual playable activities (not internal IDs or keys), reviewed
// against the guide and game menus. Categories and planned tiles are not modes.
const ACTIVITIES=Object.freeze({
  'dansk-mester':['Meaning quiz','Flashcards','Danish–English matching','Timed challenge','Mixed practice','Spaced review','Weak-word practice'],
  'en-og-et':['Article choice','Definite form','Plural','Sentence gaps','Antonyms','Synonyms','60-second article challenge','Mistake review'],
  'kort-og-vej':['Follow directions on three fictional maps'],
  'beskedjagten':['Compare old and updated messages'],
  'butikslisten':['Match shopping list to shelf signs'],
  'tal-og-tid':['Read a clock','Find a clock','Digital time','Numbers','Years','Ordinal numbers','Dates','Prices'],
  'boejningsvaerkstedet':['Four noun forms','Build noun phrases','Adjective inflection','Comparison','Definite versus indefinite','Quantity words'],
  'vaelg-et-svar':['Choose a conversational response'],
  'verb-glosekort':['Verb flashcards','Review difficult cards'],
  'magiske-verber':['Sentence quiz','Change tense','Build the perfect','Irregular verbs','Repair incorrect forms','Identify a tense','Timed challenge','Mixed review'],
  'praepositionsmester':['Fill a gap','Select an answer','Drag a preposition','Find or correct a mistake','Confused pairs','English-to-Danish translation','Timed challenge','Mistake review'],
  'sammensatte-ord':['Build a compound word','One word or several words'],
  'faste-makkerpar':['Choose the verb in a collocation'],
  'nutids-r-vaerksted':['Choose the substitution form and correct the verb'],
  'falske-venner':['Everyday contexts','Work and leisure contexts','Review'],
  'pronomenmysteriet':['Subject and object pronouns','Possessive agreement','Reflexive possessives','Den/det/de','Nogen/nogle/noget','Demonstratives'],
  'tidsmaskinen':['Present versus past','Past versus perfect','Past perfect','Future constructions','Modal verbs','Conditional sentences','Infinitives with at','Active or passive','Commands'],
  'saetningsmaskinen':['Place the adverb','Transform a main clause into a subordinate clause','Build a direct question','Build an indirect question'],
  'konjunktion-crush':['Choose a conjunction','Mistake review'],
  'forbindeord':['Choose linking words','Weak-word review'],
  'danske-antonymer':['Choose an opposite','Match pairs','Write the missing opposite','Reverse translation','Timed challenge','Theme or difficulty practice','Mistake review'],
  'ordstillingsdetektiven':['Reorder sentences in progression cases','Weak sentences','Final mixed challenge'],
  'adverbier-og-bindeord':['Meaning','Sentence gaps','Translation','Word order','Word classes','Linking words','Listening','Challenge rounds'],
  'laeseforstaaelse':['Find oplysningen','Læs og vælg','Sæt afsnittet ind','Det manglende ord'],
  'idiomjaegeren':['Match idioms and meanings','Recognise expressions in examples','Fill missing words','Complete phrases','Memory and matching','Themed practice','Timed or survival challenge','Choose in context','Advanced and mixed practice']
});
// A change to the reviewed English mode description requires an explicit mode-ledger review.
const MODE_REVIEW_SHA256=Object.freeze({
'dansk-mester':'d2c3fecfc7b8268edb4cfcb104bf828d8ee81049d098feb24af0d8d1e3b9cbab',
  'en-og-et':'d280ea2a221992fb8ca62001a369619e66c0e8e58d789c1fbace2c89a1b3ce29',
  'kort-og-vej':'6f41b40ead81c0ab6b4d3472031f8245ad06c8d200fa6468f4cba5c2f054f1c0',
  'beskedjagten':'719dc4c187695f09314f3ba4788ebc66cc5dc9c8d5f7ca84eb499e956c870ba7',
  'butikslisten':'50c495b0a5a2a817faff8048f35aa7793444431037327a8b1a4239374f47d5ad',
  'tal-og-tid':'2e7c5aed6f14a9d23ca20af63cd2d36cee81b22ae2d92416a7d40a5a845de431',
  'boejningsvaerkstedet':'2930bae39bfc1431d71aa1f601821819d99ba43293eb5316c07d645ea913f4fe',
  'vaelg-et-svar':'46b38087588b36bf447715a212bd078da1f8f73754f22565b875aadf2f24853d',
  'verb-glosekort':'2131342e676bfb3e390e503c59fcdfd3f9424f48d8b61e439ab495fea3dc5891',
  'magiske-verber':'7d292245b471a9dc59c101d3f95221ab5ba6b7eab9bbe5ef1010552c8d0cf21b',
  'praepositionsmester':'4c4b81ab7ba66e5b1f74f3496071212839f9eaaa344fc583c6e9985cae3183b3',
  'sammensatte-ord':'789b142ba0e93a697590c5083ca7f5f0d1bfb835bd5953141e9ab5163c54a288',
  'faste-makkerpar':'b82ddc478b41bbb1a83053f7e223201c69545e9fd335cdda4238745522d0813a',
  'nutids-r-vaerksted':'ef8df8d5e959513ad3cb019731018af6ac987b6376b6cfbfb49eb7243e04bd82',
  'falske-venner':'a7f3c3f2be95720febe99ab0770340a69d18bd46f49c44109fa18360744fc6b3',
  'pronomenmysteriet':'26c569c97145337534b73578fce00ec3d648794c1a9896d0da16febacd923c7a',
  'tidsmaskinen':'850f235253389db03d3c5ffd27581e58b3e2013cce50fada8999f41c92ac202d',
  'saetningsmaskinen':'d3c87da0ccd9695f1ec896b1cb30910f0d3a4aeb4fc7c7ea0743799629147948',
  'konjunktion-crush':'c545a15f115f4b197a7bff5fecb4d4ff128fd8399c4204e53a54e78c397b30d7',
  'forbindeord':'ce3e8afc5d09cb0cd30095b1ccf0db4e24c356782510436fac0710c44563b5de',
  'danske-antonymer':'a2028c70b09718a024924eef13f81f4b7d3d82eebef0c8e84eed2b8d90158249',
  'ordstillingsdetektiven':'0591cc829e94d5a470be0db66a797863efcd9d5841aa05770bacb67d5bce743c',
  'adverbier-og-bindeord':'082690770ef0ef8c0d6ccb12f119fded62afd6ca5dee72b8884e4a04f760aa71',
  'laeseforstaaelse':'ef43921a6cd5f459f95f21cff9ba636eaece59898e351fb6fa140e6aa957f1a7',
  'idiomjaegeren':'b8fe30c93f487f7ece35225afb77727db5c9d3758526ba86355328c3ad495f71',
});
const wikiRoute=l=>(l==='da'?'wiki/':l+'/wiki/')+'index.html';
const blogRoute=l=>(l==='en'?'blog/':l+'/blog/')+'index.html';
const guides=['en/en-or-et/index.html','en/danish-word-order/index.html','en/danish-prepositions/index.html','en/danish-verb-tenses/index.html','en/danish-pronouns/index.html'];
const oldPosts=['blog/danish-inversion/index.html','blog/og-fordi-derfor/index.html','blog/ikke-in-subordinate-clauses/index.html','blog/sin-or-hans/index.html','blog/har-or-er-perfect/index.html'];
const ARTICLE_TOPICS=['asking-directions','conversation-help','danish-compound-words','danish-english-false-friends','danish-inversion','danish-present-tense-r','danish-reading-comprehension','danish-shopping','danish-text-messages','danish-word-combinations','har-or-er-perfect','ikke-in-subordinate-clauses','og-fordi-derfor','sin-or-hans','telling-the-time'];
// The only article that practises two games, and so is listed under both.
const TWO_GAME_TOPIC='og-fordi-derfor';
const TWO_GAME_URLS=[SITE+'forbindenor/Forbindenor.html',SITE+'konjunktioner/konjunktioner.html'];
const TWO_GAME_IDS=['forbindeord','konjunktion-crush'];
const TWO_GAME_ARTICLES=LANGS.map(l=>SITE+(l==='en'?'':l+'/')+'blog/'+TWO_GAME_TOPIC+'/index.html');
const exactKeys=(obj,keys,label)=>{assert.ok(obj&&typeof obj==='object'&&!Array.isArray(obj),label);assert.deepEqual(Object.keys(obj).sort(),[...keys].sort(),label+' fields');};
function cleanText(s){
  assert.equal(typeof s,'string');
  assert.ok(!/<(?:script|style|iframe|object|embed)\b/i.test(s),'non-public markup');
  let v=s.replace(/<[^>]*>/g,'').replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi,(m,k)=>{
    if(k[0]==='#')return String.fromCodePoint(k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1)));
    return ({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '})[k.toLowerCase()];
  }).replace(/\s+/g,' ').trim();
  assert.ok(v&&v.length<=2500&&!/[\x00-\x1f<>]/.test(v),'bounded plain text');
  assert.ok(!/(?:chatgpt\.com\/space|github\.com\/tasio1|(?:private|privat) (?:editorial|review|redaktionelt)|BEGIN [A-Z ]*PRIVATE KEY|(?:access[_-]?token|api[_-]?key)\s*[=:])/i.test(v),'nonpublic text');
  return v;
}
const localised=(fn)=>Object.fromEntries(LANGS.map(l=>[l,fn(l)]));
function pathForUrl(url,locs){
  const u=new URL(url);
  assert.equal(u.origin,new URL(SITE).origin);
  assert.equal(u.username+u.password+u.search+u.hash,'');
  assert.ok(locs.has(url),'route not on public sitemap: '+url);
  const rel=decodeURIComponent(u.pathname.slice(1))||'index.html';
  assert.ok(/^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.html$/.test(rel),'unsafe public route: '+rel);
  assert.ok(!rel.split('/').some(part=>/^(?:admin|db|database|docs|internal|private|preview|scripts|staging|tests)$/i.test(part)),'private route: '+rel);
  return rel;
}
function field(block,name){
  const rr=new RegExp('(?:^|[,\\s])'+name+':\\s*("(?:\\\\.|[^"\\\\])*")','g');
  const hits=[...block.matchAll(rr)];assert.equal(hits.length,1,'expected one field '+name);
  return JSON.parse(hits[0][1]);
}
function records(source,marker,keys){
  const m=source.match(marker);assert.ok(m,'missing source marker');
  const rows=[...m[1].matchAll(/\{([^{}]*)\}/g)].map(v=>Object.fromEntries(keys.map(k=>[k,field(v[1],k)])));
  assert.equal(rows.length,25,'exactly 25 games');
  return rows;
}
function canonical(html){
  return html.match(/<link rel="canonical" href="([^"]+)"\s*\/?>/)?.[1];
}
function readAllowed(root,rel){
  assert.ok(/^(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+$/.test(rel)&&!rel.includes('..'),'unsafe path');
  const file=path.resolve(root,rel);
  assert.ok(file.startsWith(path.resolve(root)+path.sep),'path outside site');
  assert.ok(!fs.lstatSync(file).isSymbolicLink(),'symlink source');
  assert.ok(fs.realpathSync(file).startsWith(fs.realpathSync(root)+path.sep),'source escapes root');
  return fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
}
function hrefToCanonical(href,base,locs){
  const url=new URL(href,base).href;
  pathForUrl(url,locs);
  return url;
}
// Respect generic and named search-crawler noindex/none, regardless of
// attribute ordering, case, quoting or entities. Do not inspect JS strings.
function indexable(html){
  const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1];
  assert.ok(head,'missing HTML head');
  const metadata=head.replace(/<!--[\s\S]*?-->/g,'').replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)\s*>/gi,'');
  const tags=metadata.matchAll(/<meta\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi);
  for(const [tag] of tags){
    const attrs=new Map();
    const raw=tag.replace(/^<meta\b/i,'').replace(/\/?>$/,'');
    for(const m of raw.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g)){
      const key=m[1].toLowerCase();
      const value=m[2]??m[3]??m[4]??'';
      const decoded=value.replace(/&#(x[0-9a-f]+|\d+);/gi,(_,n)=>String.fromCodePoint(n[0].toLowerCase()==='x'?parseInt(n.slice(1),16):Number(n)));
      if(!attrs.has(key))attrs.set(key,[]);
      attrs.get(key).push(decoded.toLowerCase().trim());
    }
    const names=attrs.get('name')||[];
    if(!names.some(n=>['robots','googlebot','googlebot-news','bingbot','oai-searchbot','chatgpt-user'].includes(n)))continue;
    if((attrs.get('content')||[]).some(v=>v.split(/[\s,]+/).some(t=>t==='noindex'||t==='none')))return false;
  }
  return true;
}
function pageInfo(read,rel,locs){
  const html=read(rel);const url=SITE+rel;
  assert.equal(canonical(html),url,'canonical '+rel);
  pathForUrl(url,locs);
  assert.ok(indexable(html),'noindex '+rel);
  const lang=html.match(/<html\b[^>]*lang="([^"]+)"/i)?.[1];
  assert.ok(LANGS.includes(lang),'unknown language');
  const title=cleanText(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]);
  return {html,url,lang,title};
}
function altSet(html){
  return Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/?>/g)].map(m=>[m[1],m[2]]));
}
function verifyLocalised(read,infos,locs){
  assert.equal(infos.length,4);
  const urls=Object.fromEntries(infos.map(p=>[p.lang,p.url]));
  assert.deepEqual(Object.keys(urls).sort(),[...LANGS].sort());
  const expected={...urls,'x-default':urls.da};
  for(const p of infos){
    assert.deepEqual(altSet(p.html),expected,'localized alternates '+p.url);
    for(const url of Object.values(expected))pathForUrl(url,locs);
  }
  return localised(l=>urls[l]);
}
function parseWiki(read,rel,locs,games){
  const p=pageInfo(read,rel,locs);
  const blocks=[...p.html.matchAll(/<article class="wiki-game" data-game="([^"]+)" data-level="([^"]+)">([\s\S]*?)<\/article>/g)];
  assert.equal(blocks.length,25);
  const data={};
  blocks.forEach((m,i)=>{
    const g=games[i]; assert.equal(m[1],g.url.slice(SITE.length));assert.equal(m[2],g.cefr.label);
    const part=m[3];
    assert.equal(cleanText(part.match(/class="wiki-game-name" lang="da">([^<]+)<\/span>/)?.[1]),g.title.da);
    const paras=[...part.matchAll(/<p(?: class="([^"]*)")?>([\s\S]*?)<\/p>/g)];
    assert.equal(paras.length,5,'wiki paragraph schema '+m[1]);
    assert.equal(paras[0][1],'wiki-level');
    const skill=cleanText(paras[0][2].match(/<strong>[^<]+<\/strong>[\s\S]*?<strong>[^<]+<\/strong>([\s\S]*)/)?.[1]);
    const howToPlay=cleanText(paras[2][2].replace(/^<strong>[^<]+<\/strong>/,''));
    const teacherIdea=cleanText(paras[3][2].replace(/^<strong>[^<]+<\/strong>/,''));
    const href=paras[4][2].match(/<a class="wiki-game-link sd-btn" href="([^"]+)" data-blog-locale="([^"]+)"/);
    assert.ok(href);assert.equal(href[2],p.lang);assert.equal(hrefToCanonical(href[1],p.url,locs),g.url);
    data[g.id]={skill,overview:cleanText(paras[1][2]),howToPlay,teacherIdea};
  });
  return {...p,data};
}
function describe(read,rel,locs,gameUrls){
  const p=pageInfo(read,rel,locs);
  const desc=p.html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const cta=p.html.match(/<div class="(?:learner-)?cta">([\s\S]*?)<\/div>/);assert.ok(cta,'missing guide CTA '+rel);
  const targets=[...cta[1].matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>hrefToCanonical(m[1],p.url,locs));
  assert.ok(targets.length&&targets.every(u=>gameUrls.has(u)),'guide CTA must link actual games: '+rel);
  return {url:p.url,title:p.title,description:cleanText(desc),gameUrls:targets};
}
export function generate(root=ROOT, overrides={}){
  const read=rel=>Object.hasOwn(overrides,rel)?overrides[rel]:readAllowed(root,rel);
  const sitemap=read('sitemap.xml');
  const sitemapUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);const locs=new Set(sitemapUrls);
  assert.equal(locs.size,sitemapUrls.length,'duplicate sitemap URL');
  for(const url of locs)pathForUrl(url,locs);
  const home=read('index.html');
  const raw=records(home,/const games = \[([\s\S]*?)\n\];/,['title','description','level','type','url']);
  const nav=records(read('shared/sjovt.js'),/var NAV_GAMES = \[([\s\S]*?)\n  \];/,['t','u','en','uk','pl']);
  const navMap=new Map(nav.map(g=>[g.u,g]));assert.equal(navMap.size,25);
  const localeMatch=read('shared/home-locale.js').match(/window\.SjovtHomeLocale\s*=\s*(\{[\s\S]*\})\s*;\s*$/);
  assert.ok(localeMatch,'expected JSON home locale object');const locale=JSON.parse(localeMatch[1]);
  assert.deepEqual(Object.keys(locale).sort(),['en','pl','uk']);
  assert.ok(home.includes('data-sd-home-localized')&&LANGS.slice(1).every(l=>/25/.test(locale[l].notice)),'four-locale support declaration');
  const games=raw.map(g=>{
    const route=g.url.replace(/^\.\//,'');assert.equal(g.url,'./'+route);assert.ok(Object.hasOwn(GAME_IDS,route),'unmapped game route');
    const p=pageInfo(read,route,locs);assert.equal(p.lang,'da');
    const n=navMap.get(route);assert.ok(n);assert.equal(n.t,g.title);
    const level=g.level.match(/^([ABC][12])(?:[-–]([ABC][12]))?$/);assert.ok(level);
    const min=level[1],max=level[2]||level[1];assert.ok(CEFR.indexOf(min)<=CEFR.indexOf(max));
    return {
      id:GAME_IDS[route],url:p.url,
      title:localised(l=>cleanText(l==='da'?g.title:n[l])),
      description:localised(l=>cleanText(l==='da'?g.description:locale[l].descriptions[g.url])),
      category:localised(l=>cleanText(l==='da'?g.type:locale[l].types[g.type])),
      cefr:{min,max,label:min===max?min:min+'–'+max},exerciseLanguage:'da',supportLanguages:[...LANGS],free:true,
      activities:[...ACTIVITIES[GAME_IDS[route]]],
      ...(route==='falske-venner/index.html'?{responseLanguage:'en'}:{})
    };
  });
  assert.equal(new Set(games.map(g=>g.id)).size,25);assert.equal(new Set(games.map(g=>g.url)).size,25);
  const rank=g=>10*CEFR.indexOf(g.cefr.min)+CEFR.indexOf(g.cefr.max);
  assert.deepEqual(games.map(rank),games.map(rank).sort((a,b)=>a-b),'CEFR order');
  const wiki=LANGS.map(l=>parseWiki(read,wikiRoute(l),locs,games));
  const wikiLinks=verifyLocalised(read,wiki,locs);
  const blogs=LANGS.map(l=>pageInfo(read,blogRoute(l),locs));const blogLinks=verifyLocalised(read,blogs,locs);
  const infoByUrl=new Map(games.map(g=>[g.url,g]));
  const articles={};let count=0;
  // Only article metadata and the game CTA; never extract the answer section.
  for(const url of locs){
    const rel=pathForUrl(url,locs);
    if(!/^(?:da\/|uk\/|pl\/)?blog\/[^/]+\/index\.html$/.test(rel))continue;
    const p=pageInfo(read,rel,locs);
    const slug=rel.match(/blog\/([^/]+)\/index\.html$/)[1];
    const cta=p.html.match(/<div class="learner-cta">([\s\S]*?)<\/div>/);
    assert.ok(cta,'missing learner game CTA '+rel);
    const anchors=[...cta[1].matchAll(/<a href="([^"]+)" data-blog-locale="([^"]+)"/g)];
    const expectedLinks=slug===TWO_GAME_TOPIC?2:1;
    assert.equal(anchors.length,expectedLinks,'learner CTA link count '+rel);
    assert.equal([...cta[1].matchAll(/<a\b/gi)].length,expectedLinks,'unexpected learner CTA link '+rel);
    const gameUrls=anchors.map(a=>{
      assert.equal(a[2],p.lang,'learner CTA locale '+rel);
      const gameUrl=hrefToCanonical(a[1],p.url,locs);assert.ok(infoByUrl.has(gameUrl),'learner CTA must link an actual game: '+rel);
      return gameUrl;
    }).sort();
    if(slug===TWO_GAME_TOPIC)assert.deepEqual(gameUrls,TWO_GAME_URLS,'conjunction article games '+rel);
    (articles[slug]??=[]).push({...p,gameUrls});count++;
  }
  assert.ok(ARTICLE_TOPICS.every(slug=>Object.hasOwn(articles,slug)),'missing baseline learner topic');
  assert.ok(count>=60&&count===4*Object.keys(articles).length,'complete four-language learner articles, at least the 60 released baseline');
  const grouped=[];
  for(const [slug,infos] of Object.entries(articles).sort(([a],[b])=>a<b?-1:1)){
    verifyLocalised(read,infos,locs);
    for(const x of infos)assert.deepEqual(x.gameUrls,infos[0].gameUrls,'article game parity '+slug);
    const related=LANGS.map(lang=>{const p=infos.find(x=>x.lang===lang);return {lang,url:p.url,title:p.title};});
    grouped.push({gameUrls:infos[0].gameUrls,related});
  }
  for(const g of games){
    const fetchField=(l,k)=>wiki.find(w=>w.lang===l).data[g.id][k];
    g.skill=localised(l=>fetchField(l,'skill'));
    g.overview=localised(l=>fetchField(l,'overview'));
    g.howToPlay=localised(l=>fetchField(l,'howToPlay'));
    assert.equal(createHash('sha256').update(g.howToPlay.en,'utf8').digest('hex'),MODE_REVIEW_SHA256[g.id],'review activity ledger for changed wiki how-to: '+g.id);
    g.teacherIdea=localised(l=>fetchField(l,'teacherIdea'));
    g.wikiLinks={...wikiLinks};
    g.relatedArticles=grouped.filter(a=>a.gameUrls.includes(g.url)).flatMap(a=>a.related);
  }
  const catalog={schemaVersion:1,siteUrl:SITE,exerciseLanguage:'da',supportLanguages:[...LANGS],
    levelMeaning:'Recommended starting range; practice feedback is not a formal assessment.',
    resources:{wiki:wikiLinks,blog:blogLinks,englishGuides:guides.map(p=>describe(read,p,locs,infoByUrl)),olderEnglishPosts:oldPosts.map(p=>describe(read,p,locs,infoByUrl))},games};
  validateCatalog(catalog,locs);
  const sections=['# Sjovt Dansk',
    '> Sjovt Dansk (Fun Danish) is a free collection of browser games and practical learning guides for Danish learners. All 25 games keep the assessed material in Danish and provide support in Danish, English, Ukrainian and Polish. The learner blog and game guide are available in these four languages.',
    'Recommended CEFR ranges indicate starting points, not formal assessment. Some games include more advanced practice. Falske venner requires English for the response. The reading practice inspired by Prøve i Dansk 3 is not official exam material.',
    '## Game catalogue (ascending recommended CEFR level)',
    ...games.map(g=>'- ['+g.title.da+']('+g.url+'): '+g.description.en+' '+g.cefr.label+'.'+(g.responseLanguage?' Danish-to-English exercise.':'')),
    '## Learner game guide',
    ...LANGS.map(l=>'- ['+({da:'Dansk',en:'English',uk:'Українська',pl:'Polski'})[l]+']('+wikiLinks[l]+'): learning goals, gameplay and practice ideas.'),
    '## Learner articles',
    ...LANGS.map(l=>'- ['+({da:'Dansk',en:'English',uk:'Українська',pl:'Polski'})[l]+']('+blogLinks[l]+')'),
    ...grouped.flatMap(a=>a.related).map(x=>'- ['+x.title.replace(/\]/g,'')+']('+x.url+')'),
    '## English grammar guides',
    ...catalog.resources.englishGuides.map(x=>'- ['+x.title.replace(/\]/g,'')+']('+x.url+'): '+x.description),
    '## Optional',
    '- [Machine-readable game catalogue]('+SITE+'catalog.json): versioned public metadata and links, no answer bank or learner data.',
    '- [Sitemap]('+SITE+'sitemap.xml): public HTML routes.'
  ];
  const llms=sections.map((line,i)=>(i>0&&line.startsWith('##')?'\n':'')+line.trimEnd()+(line.startsWith('#')||line.startsWith('>')||(!line.startsWith('-')&&i>0)?'\n':'')).join('\n')+'\n';
  return {catalog,llms,locs};
}
export function validateCatalog(c,locs,expected){
  exactKeys(c,['schemaVersion','siteUrl','exerciseLanguage','supportLanguages','levelMeaning','resources','games'],'catalog');
  assert.equal(c.schemaVersion,1);assert.equal(c.siteUrl,SITE);assert.equal(c.exerciseLanguage,'da');assert.deepEqual(c.supportLanguages,LANGS);
  exactKeys(c.resources,['wiki','blog','englishGuides','olderEnglishPosts'],'resources');
  for(const k of ['wiki','blog']){exactKeys(c.resources[k],LANGS,k);for(const l of LANGS)pathForUrl(c.resources[k][l],locs);}
  for(const k of ['englishGuides','olderEnglishPosts']){assert.equal(c.resources[k].length,5);for(const x of c.resources[k]){exactKeys(x,['url','title','description','gameUrls'],k);pathForUrl(x.url,locs);cleanText(x.title);cleanText(x.description);assert.ok(x.gameUrls.length);for(const u of x.gameUrls)assert.ok(Object.hasOwn(GAME_IDS,pathForUrl(u,locs)));}}
  assert.equal(c.games.length,25);
  const ids=new Set(),urls=new Set(),articleGames=new Map();let articleCount=0;let previous=-1;
  for(const g of c.games){
    exactKeys(g,['id','url','title','description','category','cefr','exerciseLanguage','supportLanguages','free','activities','skill','overview','howToPlay','teacherIdea','wikiLinks','relatedArticles',...(g.id==='falske-venner'?['responseLanguage']:[])],'game');
    assert.equal(g.id,GAME_IDS[pathForUrl(g.url,locs)]);assert.ok(!ids.has(g.id)&&!urls.has(g.url));ids.add(g.id);urls.add(g.url);
    assert.equal(g.exerciseLanguage,'da');assert.deepEqual(g.supportLanguages,LANGS);assert.equal(g.free,true);
    if(g.id==='falske-venner')assert.equal(g.responseLanguage,'en');
    for(const key of ['title','description','category','skill','overview','howToPlay','teacherIdea']){exactKeys(g[key],LANGS,key);for(const l of LANGS)cleanText(g[key][l]);}
    assert.deepEqual(g.activities,ACTIVITIES[g.id],'reviewed playable activities');g.activities.forEach(cleanText);
    exactKeys(g.cefr,['min','max','label'],'cefr');
    const lo=CEFR.indexOf(g.cefr.min),hi=CEFR.indexOf(g.cefr.max);assert.ok(lo>=0&&hi>=lo&&lo*10+hi>=previous);previous=lo*10+hi;
    assert.equal(g.cefr.label,lo===hi?g.cefr.min:g.cefr.min+'–'+g.cefr.max);
    exactKeys(g.wikiLinks,LANGS,'wiki links');assert.deepEqual(g.wikiLinks,c.resources.wiki);
    const own=new Set();
    for(const a of g.relatedArticles){
      exactKeys(a,['lang','url','title'],'article');assert.ok(LANGS.includes(a.lang));pathForUrl(a.url,locs);assert.ok(!own.has(a.url),'duplicate related article');own.add(a.url);cleanText(a.title);articleCount++;
      if(!articleGames.has(a.url))articleGames.set(a.url,new Set());
      articleGames.get(a.url).add(g.id);
    }
  }
  for(const [url,gameIds] of articleGames)if(!TWO_GAME_ARTICLES.includes(url))assert.equal(gameIds.size,1,'duplicate related article');
  for(const url of TWO_GAME_ARTICLES)assert.deepEqual([...(articleGames.get(url)??[])].sort(),TWO_GAME_IDS,'conjunction article must be listed under both games');
  assert.ok(articleGames.size>=60&&articleGames.size%4===0&&articleCount===articleGames.size+TWO_GAME_ARTICLES.length);
  if(expected)assert.deepEqual(c,expected,'catalog differs from authoritative public source');
}
export function serialized(c){return JSON.stringify(c,null,2)+'\n';}
const invoked=process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url;
if(invoked){
  const {catalog,llms}=generate();
  for(const [file,body] of [['catalog.json',serialized(catalog)],['llms.txt',llms]]){
    const dest=path.join(ROOT,file);
    if(process.argv.includes('--check'))assert.equal(fs.readFileSync(dest,'utf8').replace(/\r\n/g,'\n'),body,file+' stale; regenerate');
    else fs.writeFileSync(dest,body,'utf8');
  }
  console.log('PASS '+catalog.games.length+' public game entries, '+catalog.games.reduce((n,g)=>n+g.relatedArticles.length,0)+' article links and deterministic llms.txt');
}
