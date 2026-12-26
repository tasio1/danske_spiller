// Static SEO guards (no browser, no deps). Usage: node tests/seo-static.mjs
// 1. Homepage: the static fallback cards match the `games` array (same URLs, same order).
// 2. Sitemap: every <loc> is the canonical URL of an existing page.
// 3. Game pages: ship the plain-HTML home link (<nav class="sd-bar" data-sd-static>).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://sjovtdansk.dk/';
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) fails++; };

// 1. homepage cards
const home = read('index.html');
const arrayUrls = [...home.match(/const games = \[[\s\S]*?\n\];/)[0].matchAll(/url: "([^"]+)"/g)].map(m => m[1]);
const gridHtml = home.match(/<div class="grid" id="games">([\s\S]*?)\n      <\/div>/)[1];
const staticUrls = [...gridHtml.matchAll(/<a class="sd-card card" href="([^"]+)"/g)].map(m => m[1]);
check(arrayUrls.length > 0 && JSON.stringify(arrayUrls) === JSON.stringify(staticUrls),
  `homepage static cards match games array (${staticUrls.length}/${arrayUrls.length})`);
// CEFR ordering is by minimum starting level, then upper range (no invented levels).
const CEFR = ['A1','A2','B1','B2','C1','C2'];
const cefrRank = v => {
  const match = /^([ABC][12])(?:[-\u2013]([ABC][12]))?$/.exec(v);
  if (!match) return -1;
  const lo = CEFR.indexOf(match[1]), hi = CEFR.indexOf(match[2] || match[1]);
  return hi < lo ? -1 : lo * 10 + hi;
};
const dynamicLevels = [...home.match(/const games = \[[\s\S]*?\n\];/)[0].matchAll(/level: "([^"]+)"/g)].map(m=>m[1]);
const staticLevels = [...gridHtml.matchAll(/<a class="sd-card card"[^>]*>[^\n]*?<span class="sd-badge">([ABC][12](?:[-\u2013][ABC][12])?)<\/span>/g)].map(m=>m[1]);
const dynamicRanks = dynamicLevels.map(cefrRank);
check(dynamicRanks.length === arrayUrls.length && dynamicRanks.every((v,i)=>v>=0 && (!i||v>=dynamicRanks[i-1])), 'dashboard game cards ascending CEFR');
check(JSON.stringify(dynamicRanks)===JSON.stringify(staticLevels.map(cefrRank)), 'static and dynamic CEFR labels agree');
const englishGameSection = read('en/index.html').match(/The games<\/h2>\s*<ul class="post-list">([\s\S]*?)<\/ul>/);
const englishUrls = [...(englishGameSection?.[1]||'').matchAll(/href="\.\.\/([^"]+)"/g)].map(m=>'./'+m[1]);
check(JSON.stringify(englishUrls)===JSON.stringify(arrayUrls),'English game catalogue follows dashboard order');
for (const u of arrayUrls) check(fs.existsSync(path.join(ROOT, decodeURI(u))), `game link exists: ${u}`);
check(arrayUrls.filter(u => u === "./saetningsmaskinen/index.html").length === 1,
  "Sætningsmaskinen has exactly one homepage card");

// 2. sitemap <loc> == canonical
const locs = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
for (const loc of locs) {
  const rel = loc.slice(SITE.length) || 'index.html';
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) { check(false, `sitemap page exists: ${rel}`); continue; }
  const canon = (fs.readFileSync(file, 'utf8').match(/rel="canonical" href="([^"]+)"/) || [])[1];
  check(canon === loc && !/\s/.test(loc), `sitemap loc = canonical: ${loc}`);
}

// 3. static home link on every game page (every sitemap page except the homepage)
for (const loc of locs.filter(l => l !== SITE)) {
  const rel = loc.slice(SITE.length);
  if (!fs.existsSync(path.join(ROOT, rel))) continue;
  check(/<nav class="sd-bar"[^>]*data-sd-static><a class="sd-bar-home" href="[^"]*index\.html"[^>]*>/.test(read(rel)), `static home link: ${rel}`);
}

// 4. hreflang: every alternate exists, includes the page itself, and is reciprocated with the same set.
const alts = (rel) => Object.fromEntries([...read(rel).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g)].map(m => [m[1], m[2]]));
for (const loc of locs) {
  const rel = loc.slice(SITE.length) || 'index.html';
  if (!fs.existsSync(path.join(ROOT, rel))) continue;
  const a = alts(rel);
  if (!Object.keys(a).length) continue;
  check(Object.values(a).includes(loc), `hreflang includes self: ${rel}`);
  check('x-default' in a, `hreflang has x-default: ${rel}`);
  for (const [lang, href] of Object.entries(a)) {
    const other = href.slice(SITE.length) || 'index.html';
    if (!fs.existsSync(path.join(ROOT, other))) { check(false, `hreflang ${lang} target exists: ${rel} -> ${href}`); continue; }
    check(JSON.stringify(alts(other)) === JSON.stringify(a) || JSON.stringify(Object.entries(alts(other)).sort()) === JSON.stringify(Object.entries(a).sort()),
      `hreflang reciprocal: ${rel} <-> ${other}`);
  }
}

// 5. icons + share image on every page; "Øv videre" related-game links on every game page.
for (const f of ['favicon.svg', 'favicon-36.png', 'apple-touch-icon.png', 'og-image.png']) {
  check(fs.existsSync(path.join(ROOT, 'shared/icons', f)), `icon file exists: shared/icons/${f}`);
}
for (const loc of locs) {
  const rel = loc.slice(SITE.length) || 'index.html';
  if (!fs.existsSync(path.join(ROOT, rel))) continue;
  const html = read(rel);
  const fav = (html.match(/<link rel="icon" href="([^"]+favicon\.svg)"/) || [])[1];
  check(fav && fs.existsSync(path.resolve(path.dirname(path.join(ROOT, rel)), fav)), `favicon link resolves: ${rel}`);
  check(html.includes(`<meta property="og:image" content="${SITE}shared/icons/og-image.png" />`), `og:image: ${rel}`);
}
for (const u of arrayUrls) {
  const rel = decodeURI(u).replace(/^\.\//, '');
  const html = read(rel);
  const block = (html.match(/<nav class="sd-next"[\s\S]*?<\/nav>/) || [''])[0];
  const links = [...block.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  check(links.length === 2, `"Øv videre" has 2 links: ${rel}`);
  for (const l of links) check(fs.existsSync(path.resolve(path.dirname(path.join(ROOT, rel)), l)), `"Øv videre" link resolves: ${rel} -> ${l}`);
}

// Production release: each listed game is indexable and discoverable, and catalogue links are unique.
check(new Set(locs).size===locs.length,'sitemap URLs unique');
check(new Set(arrayUrls).size===arrayUrls.length,'homepage game routes unique');
const navRoutes=[...read('shared/sjovt.js').match(/var NAV_GAMES = \[[\s\S]*?\n  \];/)[0].matchAll(/u: "([^"]+)"/g)].map(m=>m[1]);
check(new Set(navRoutes).size===navRoutes.length,'drawer destinations unique');
check(navRoutes.length===arrayUrls.length && arrayUrls.every(u=>navRoutes.includes(u.replace(/^\.\//,''))),'drawer contains every home game');
for(const u of arrayUrls){const rel=u.replace(/^\.\//,'');const html=read(rel);check(locs.includes(SITE+rel),'indexed catalog game: '+rel);check(!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html),'production game permits indexing: '+rel);}
// Whole-site SEO quality: all indexed URLs, including guides and English pages.
const allTitles = new Map(), allDescriptions = new Map();
const normalizeSeoText = s => s.normalize('NFC').replace(/\s+/g,' ').trim().toLowerCase();
for (const loc of locs) {
  const rel = loc.slice(SITE.length) || 'index.html';
  if (!fs.existsSync(path.join(ROOT, rel))) continue;
  const html = read(rel);
  const title = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  const desc = [...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"[^>]*>/gi)];
  const h1 = [...html.matchAll(/<h1\b/gi)];
  const lang = html.match(/<html\b[^>]*lang="([^"]*)"/i)?.[1];
  const ogLocale = html.match(/<meta\s+property="og:locale"\s+content="([^"]*)"/i)?.[1];
  const expectedLocale = /^uk\/(?:blog|wiki)\//.test(rel) ? ['uk','uk_UA'] : /^pl\/(?:blog|wiki)\//.test(rel) ? ['pl','pl_PL'] : /^(?:en\/|blog\/)/.test(rel) ? ['en','en_GB'] : ['da','da_DK'];
  for (const [label,matches,seen] of [['title',title,allTitles],['description',desc,allDescriptions]]) {
    const value = matches.length === 1 ? normalizeSeoText(matches[0][1]) : '';
    check(Boolean(value) && !seen.has(value), 'unique nonempty '+label+': '+rel+(seen.has(value)?' (duplicate of '+seen.get(value)+')':''));
    if (value) seen.set(value,rel);
  }
  check(h1.length === 1, 'one H1: '+rel);
  check(lang === expectedLocale[0] && ogLocale === expectedLocale[1], 'consistent language and share locale: '+rel);
  check((html.match(/<link\s+rel="canonical"\s+href="[^"]+"/gi)||[]).length===1, 'one canonical: '+rel);
  check(!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html), 'sitemap page permits indexing: '+rel);
}

const newRoutes=['sammensatte-ord','beskedjagten','faste-makkerpar','butikslisten','vaelg-et-svar','nutids-r-vaerksted'];
const titles=new Set(),descs=new Set();for(const slug of newRoutes){const rel=slug+'/index.html',html=read(rel);const title=html.match(/<title>([^<]+)<\/title>/)?.[1];const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];check(title&&desc&&!titles.has(title)&&!descs.has(desc),'distinct title and description: '+slug);titles.add(title);descs.add(desc);check((html.match(/<h1\b/g)||[]).length===1,'one H1: '+slug);check(html.includes('property="og:locale" content="da_DK"'),'Danish share locale: '+slug);check(read('en/index.html').includes('../'+rel),'English catalogue link: '+slug);check(read('llms.txt').includes(SITE+rel),'llms catalogue link: '+slug);}
console.log(fails ? `\n${fails} failed` : '\nall passed');
process.exit(fails ? 1 : 0);
