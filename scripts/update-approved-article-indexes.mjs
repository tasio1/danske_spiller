#!/usr/bin/env node
// Refresh blog archives, related-article labels and sitemap.xml from the approved records.
// Usage: node scripts/update-approved-article-indexes.mjs --input <records-dir> [--root <repo-dir>]
// Everything is built and validated in memory before the first write.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const DATE = '2026-12-26';
const REGULAR = [
  'telling-the-time', 'danish-shopping', 'asking-directions', 'danish-text-messages',
  'conversation-help', 'danish-compound-words', 'danish-present-tense-r',
  'danish-word-combinations', 'danish-english-false-friends', 'danish-reading-comprehension',
];
const LEGACY = [
  'danish-inversion', 'og-fordi-derfor', 'ikke-in-subordinate-clauses', 'sin-or-hans',
  'har-or-er-perfect',
];
const SLUGS = [...REGULAR, ...LEGACY];
const LANGS = ['en', 'da', 'uk', 'pl'];
const LEGACY_PREFIX = { en: 'legacyEn', da: 'legacyDa', uk: 'legacyUk', pl: 'legacyPl' };

function parseArgs(argv) {
  const args = { root: process.cwd() };
  for (let i = 0; i < argv.length; i += 2) {
    const [flag, value] = [argv[i], argv[i + 1]];
    assert(flag === '--input' || flag === '--root', `Unknown argument: ${flag}`);
    assert(value && !value.startsWith('--'), `Missing value for ${flag}`);
    args[flag.slice(2)] = path.resolve(value);
  }
  assert(args.input, '--input DIRECTORY is required');
  return args;
}

const escapeHtml = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#x27;');

const { input, root } = parseArgs(process.argv.slice(2));
const blogDir = (lang) => (lang === 'en' ? 'blog' : `${lang}/blog`);
const readLf = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
const writes = new Map(); // absolute path -> new content, changed files only

function stage(file, before, after) {
  if (after !== before) writes.set(file, after);
}

// 1. Records and article files
const records = new Map();
for (const lang of LANGS) {
  for (const slug of SLUGS) {
    const prefix = LEGACY.includes(slug) ? LEGACY_PREFIX[lang] : lang;
    const file = path.join(input, `${prefix}--${slug}.json`);
    const record = JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
    for (const field of ['title', 'meta', 'excerpt', 'level']) {
      assert(typeof record[field] === 'string' && record[field].trim(), `${file}: missing ${field}`);
    }
    const article = path.join(root, blogDir(lang), slug, 'index.html');
    assert(fs.existsSync(article), `Missing article: ${article}`);
    records.set(`${lang}/${slug}`, record);
  }
}

// 2. Archives: replace the post list only (English also drops its legacy section first)
const legacySection = /<section aria-labelledby="legacy-blog"><h2 id="legacy-blog">More English grammar articles<\/h2><ul class="post-list">[\s\S]*?<\/ul><\/section>/g;
for (const lang of LANGS) {
  const file = path.join(root, blogDir(lang), 'index.html');
  const original = readLf(file);
  let html = original;
  if (lang === 'en') {
    assert((html.match(legacySection) ?? []).length <= 1, `${file}: legacy section present more than once`);
    html = html.replace(legacySection, '');
  }
  const listPattern = /<ul class="post-list">[\s\S]*?<\/ul>/g;
  assert.equal(html.match(listPattern)?.length, 1, `${file}: expected exactly one post-list`);
  const items = SLUGS.map((slug) => {
    const { level, title, excerpt } = records.get(`${lang}/${slug}`);
    return [
      '<li>',
      `<a class="post-card" href="${slug}/index.html">`,
      `<span class="sd-badge">${escapeHtml(level)}</span>`,
      `<h2>${escapeHtml(title)}</h2>`,
      `<p>${escapeHtml(excerpt)}</p>`,
      '</a>',
      '</li>',
    ].join('');
  });
  stage(file, original, html.replace(listPattern, () => `<ul class="post-list">\n${items.join('\n')}\n</ul>`));
}

// 3. Related sections of the 40 regular articles
function relatedRanges(html) {
  const opening = /<(section|aside|nav|div|ul)\b[^>]*\b(?:class|id)="[^"]*related[^"]*"[^>]*>/gi;
  const ranges = [];
  let match;
  while ((match = opening.exec(html))) {
    const tags = new RegExp(`<(/?)${match[1]}\\b[^>]*>`, 'gi');
    tags.lastIndex = match.index;
    let depth = 0;
    let tag;
    while ((tag = tags.exec(html))) {
      depth += tag[1] ? -1 : 1;
      if (depth === 0) break;
    }
    assert(tag, 'Unclosed related section');
    ranges.push([match.index, tags.lastIndex]);
    opening.lastIndex = tags.lastIndex; // nested "related" elements are already covered
  }
  return ranges;
}

const knownLink = new RegExp(
  `(<a\\b[^>]*\\bhref="\\.\\./(${SLUGS.join('|')})/index\\.html"[^>]*>)([\\s\\S]*?)(</a>)`,
  'g',
);

function relabel(inner, title, file) {
  const label = escapeHtml(title);
  if (!inner.includes('<')) return label;
  const heading = /(<(h[2-6]|strong)\b[^>]*>)[\s\S]*?(<\/\2>)/;
  assert(heading.test(inner), `${file}: unrecognised markup inside related link`);
  return inner.replace(heading, (_, open, _tag, close) => `${open}${label}${close}`);
}

for (const lang of LANGS) {
  for (const slug of REGULAR) {
    const file = path.join(root, blogDir(lang), slug, 'index.html');
    const html = readLf(file);
    const ranges = relatedRanges(html);
    if (!ranges.length) {
      assert(!html.match(knownLink), `${file}: has article links but no element marked "related"`);
      continue;
    }
    let output = '';
    let end = 0;
    for (const [from, to] of ranges) {
      output += html.slice(end, from) + html.slice(from, to).replace(
        knownLink,
        (_, open, target, inner, close) =>
          open + relabel(inner, records.get(`${lang}/${target}`).title, file) + close,
      );
      end = to;
    }
    stage(file, html, output + html.slice(end));
  }
}

// 4. Sitemap
const sitemapFile = path.join(root, 'sitemap.xml');
const sitemap = readLf(sitemapFile);
const urlPattern = /<url>[\s\S]*?<\/url>/g;
const locOf = (block) => {
  const loc = block.match(/<loc>\s*([^<]*?)\s*<\/loc>/)?.[1];
  assert(loc, `sitemap.xml: <url> without <loc>: ${block}`);
  return loc;
};
const locs = (sitemap.match(urlPattern) ?? []).map(locOf);
assert(locs.length === 85 || locs.length === 100, `sitemap.xml: unexpected URL count ${locs.length}`);
assert.equal(new Set(locs).size, locs.length, 'sitemap.xml: duplicate URLs');

// Take the site base and the trailing "index.html" style from a known English route.
const sample = locs
  .map((loc) => loc.match(/^(.*\/)blog\/telling-the-time\/(index\.html)?$/))
  .find((m) => m && !/\/(da|uk|pl)\/$/.test(m[1]));
assert(sample, 'sitemap.xml: cannot find the English telling-the-time route');
const [, base, indexName = ''] = sample;
const route = (lang, slug) => `${base}${blogDir(lang)}/${slug ? `${slug}/` : ''}${indexName}`;

const added = ['da', 'uk', 'pl'].flatMap((lang) => LEGACY.map((slug) => route(lang, slug)));
const existingArticles = [
  ...LANGS.flatMap((lang) => REGULAR.map((slug) => route(lang, slug))),
  ...LEGACY.map((slug) => route('en', slug)),
];
const archives = LANGS.map((lang) => route(lang, ''));
const present = new Set(locs);
for (const loc of [...existingArticles, ...archives]) {
  assert(present.has(loc), `sitemap.xml: missing expected route ${loc}`);
}
const presentAdded = added.filter((loc) => present.has(loc)).length;
assert.equal(presentAdded, locs.length === 100 ? 15 : 0, 'sitemap.xml: inconsistent legacy routes');

const touched = new Set([...existingArticles, ...archives, ...added]);
let nextSitemap = sitemap.replace(urlPattern, (block) => {
  if (!touched.has(locOf(block))) return block;
  if (/<lastmod>[^<]*<\/lastmod>/.test(block)) {
    return block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${DATE}</lastmod>`);
  }
  return block.replace('</loc>', `</loc><lastmod>${DATE}</lastmod>`);
});
if (locs.length === 85) {
  assert(nextSitemap.includes('</urlset>'), 'sitemap.xml: missing </urlset>');
  const entries = added.map((loc) => `  <url><loc>${loc}</loc><lastmod>${DATE}</lastmod></url>\n`).join('');
  nextSitemap = nextSitemap.replace('</urlset>', () => `${entries}</urlset>`);
}
const finalLocs = nextSitemap.match(urlPattern).map(locOf);
assert.equal(finalLocs.length, 100, 'sitemap.xml: final URL count must be 100');
assert.equal(new Set(finalLocs).size, 100, 'sitemap.xml: duplicate URLs after update');
stage(sitemapFile, sitemap, nextSitemap);

// 5. All checks passed: write
for (const [file, content] of writes) fs.writeFileSync(file, content, 'utf8');
console.log(`Updated ${writes.size} file(s).`);
