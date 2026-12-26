// Static guards for the reading sections blog/ and en/ (no browser, no deps). Usage: node tests/blog-static.mjs
// Legacy pages retain their SEO length checks. New localized learner articles preserve reviewed titles/descriptions; all pages have one H1, valid JSON-LD and resolvable local links.
// Every quiz: data-answer points at an existing option, has one .why and one no-JS <details> fallback.
// Each section index links every article folder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0, total = 0, learnerArticles = 0;
const check = (ok, msg) => { if (!ok) { console.log(`FAIL  ${msg}`); fails++; } };
const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');

for (const section of ['blog', 'en', 'da/blog', 'uk/blog', 'pl/blog']) {
const BLOG = path.join(ROOT, section);
const posts = fs.readdirSync(BLOG, { withFileTypes: true })
  .filter(d => d.isDirectory() && !(section === 'en' && d.name === 'wiki') && fs.existsSync(path.join(BLOG, d.name, 'index.html'))).map(d => d.name);
const pages = ['index.html', ...posts.map(p => `${p}/index.html`)];
total += pages.length;

for (const page of pages) {
  const rel = `${section}/${page}`;
  const file = path.join(BLOG, page);
  const html = fs.readFileSync(file, 'utf8');
  const title = unesc((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = unesc((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const learner = html.includes('class="blog-languages"');
  if (learner) {
    check(title.trim().length >= 20 && title.length <= 105, `${rel}: reviewed localized title length`);
    check(desc.trim().length >= 65 && desc.length <= 200, `${rel}: reviewed localized description length`);
  } else {
    check(title.length >= 50 && title.length <= 60, `${rel}: title ${title.length} chars (50-60)`);
    check(desc.length >= 140 && desc.length <= 155, `${rel}: description ${desc.length} chars (140-155)`);
  }
  check((html.match(/<h1[\s>]/g) || []).length === 1, `${rel}: exactly one <h1>`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { check(false, `${rel}: JSON-LD parse error ${e.message}`); }
  }
  for (const m of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    check(fs.existsSync(path.resolve(path.dirname(file), m[1].split('?')[0])), `${rel}: broken link ${m[1]}`);
  }
  let validQuizzes = 0;
  for (const q of html.matchAll(/<div class="quiz" data-answer="(\d+)">([\s\S]*?)<\/details>/g)) {
    const opts = (q[2].match(/<div class="opts">([\s\S]*?)<\/div>/) || [, ''])[1];
    const n = (opts.match(/<button[\s>]/g) || []).length;
    const why = (q[2].match(/class="why"/g) || []).length === 1;
    const nojs = /<details class="nojs">/.test(q[2]);
    if (n >= 2 && Number(q[1]) < n && why && nojs) validQuizzes++;
    check(n >= 2 && Number(q[1]) < n, `${rel}: quiz answer ${q[1]} out of range (${n} options)`);
    check(why, `${rel}: quiz needs exactly one .why`);
    check(nojs, `${rel}: quiz missing no-JS <details> fallback`);
  }
  const quizzes = (html.match(/<div class="quiz"/g) || []).length;
  if (page !== 'index.html') {
    if (learner) learnerArticles++;
    if (learner && quizzes === 3) check(validQuizzes === 3, `${rel}: legacy learner page needs three valid interactive no-JS quizzes`);
    else check(learner ? /<details class="learner-answers">/.test(html) : quizzes >= 1, `${rel}: article has no accessible self-check`);
  }
}

const index = fs.readFileSync(path.join(BLOG, 'index.html'), 'utf8');
for (const p of posts) check(index.includes(`href="${p}/index.html"`), `${section} index links ${p}`);
}

// The four locale editions share exact Danish assessment strings from the reviewed source.
const fixture = JSON.parse(fs.readFileSync(path.join(ROOT,'tests/fixtures/learner-article-assessment.json'),'utf8'));
const langs=['da','en','uk','pl'];
const SITE='https://sjovtdansk.dk/';
const route=(lang,slug='')=>(lang==='en'?'blog/':lang+'/blog/')+(slug?slug+'/':'')+'index.html';
const normalize=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\*\*/g,'').trim();
const locs=new Set([...fs.readFileSync(path.join(ROOT,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
let checked=0;
for (const lang of langs) {
 const all=[route(lang),...fixture.slugs.map(s=>route(lang,s))];
 for (const [j,rel] of all.entries()) {
  const html=fs.readFileSync(path.join(ROOT,rel),'utf8');
  const slug=j===0?'':fixture.slugs[j-1];
  check(html.includes('<html lang="'+lang+'"'),rel+': exact page language');
  const alts=Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g)].map(m=>[m[1],m[2]]));
  check(Object.keys(alts).length===5&&langs.every(l=>alts[l]===SITE+route(l,slug))&&alts['x-default']===SITE+route('da',slug),rel+': all 4 exact reciprocal alternates + x-default');
  check(html.includes('<link rel="canonical" href="'+SITE+rel+'" />')&&locs.has(SITE+rel),rel+': canonical and sitemap');
  check(!/chatgpt\.com\/space|Privat redaktionelt udkast|Private editorial draft|Приватна редакційна чернетка|Prywatny szkic redakcyjny/i.test(html),rel+': no private editorial metadata');
  const switchLinks=[...html.matchAll(/<a href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)" data-blog-locale="([^"]+)"/g)];
  check(switchLinks.length===4&&switchLinks.every(m=>m[2]===m[3]&&m[3]===m[4]&&path.resolve(ROOT,path.dirname(rel),m[1])===path.resolve(ROOT,route(m[2],slug))),rel+': crawlable locale links');
  if(j===0)continue;
  const i=j-1,questions=[...html.matchAll(/<span class="learner-question" lang="da">([\s\S]*?)<\/span>/g)].map(m=>normalize(m[1]));
  check(JSON.stringify(questions)===JSON.stringify(fixture.questions[i]),rel+': exact 3 Danish questions');
  const examples=[...html.matchAll(/<li lang="da">([\s\S]*?)<\/li>/g)].map(m=>normalize(m[1]));
  check(JSON.stringify(examples)===JSON.stringify(fixture.examples[i]),rel+': exact Danish examples');
  const answer=html.match(/<p class="learner-original-answer" lang="da">([\s\S]*?)<\/p>/);
  check(answer&&normalize(answer[1])===normalize(fixture.answers[i]),rel+': original exact Danish answer key');
  const selfcheck=html.match(/<details class="learner-answers"><summary>([^<]+)<\/summary>/);
  check(selfcheck&&selfcheck[1].trim()&&html.includes('class="learner-local-answer"'),rel+': native keyboard-accessible answer reveal and localized answer');
  const local=html.match(/<p class="learner-local-answer"([^>]*)>([\s\S]*?)<\/p>/);
  check(local&&normalize(local[2]).length>0&&!/\bhidden\b/.test(local[1]),rel+': visible nonempty separate learner-local-answer');
  const game=html.match(/<div class="learner-cta"><p>[\s\S]*?<a href="([^"]+)" data-blog-locale="([^"]+)"/);
  check(game&&game[2]===lang&&path.resolve(ROOT,path.dirname(rel),game[1])===path.resolve(ROOT,fixture.games[i],'index.html'),rel+': exact live game route and language preference');
  check(html.includes('<span class="sd-badge">'+fixture.levels[i]+'</span>'),rel+': correct level');
  checked++;
 }
}
check(checked===40,'40 complete localized learner articles');
check(learnerArticles===60,'60 detailed learner article pages (15 topics x 4 locales)');

console.log(fails ? `\n${fails} failed` : `all passed (${total} pages)`);
process.exit(fails ? 1 : 0);
