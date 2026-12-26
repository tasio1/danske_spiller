#!/usr/bin/env node
// Renders the 5 approved legacy articles in 4 languages (20 pages).
// Usage: node scripts/render-approved-legacy-articles.mjs --input DIR [--root DIR]
// Every page is built and validated in memory before anything is written.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { escapeHtml } from './article-render-inline.mjs';
import { renderLegacyBody } from './article-render-legacy-body.mjs';

const SLUGS = ['danish-inversion', 'og-fordi-derfor', 'ikke-in-subordinate-clauses', 'sin-or-hans', 'har-or-er-perfect'];
const APPROVED_TEN = [
  'asking-directions', 'conversation-help', 'danish-compound-words', 'danish-english-false-friends',
  'danish-present-tense-r', 'danish-reading-comprehension', 'danish-shopping', 'danish-text-messages',
  'danish-word-combinations', 'telling-the-time',
];
const LOCALIZED = new Set([...SLUGS, ...APPROVED_TEN]);
const LANGS = ['en', 'da', 'uk', 'pl'];
const TEMPLATE_SLUG = 'telling-the-time';

const INDICES = [[1, 1, 1], [1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 0, 1]];
const KEYS = [
  ['I aften ser jeg en film.', '… drikker vi en kop kaffe.', 'Jeg går nu.'],
  ['Hun kommer, selvom hun ikke har tid.', 'Derfor går jeg i seng.', 'og.'],
  ['… fordi jeg ikke har tid.', 'Hun spørger, om du også kommer.', 'Peter drikker aldrig kaffe.'],
  ['sin.', 'sit.', 'hans.'],
  ['er.', 'har.', 'er.'],
];

const LABELS = {
  en: { quizLabel: 'Quick check', showAnswer: 'Show answer', readNext: 'Read next' },
  da: { quizLabel: 'Prøv selv', showAnswer: 'Vis svaret', readNext: 'Læs også' },
  uk: { quizLabel: 'Перевірка', showAnswer: 'Показати відповідь', readNext: 'Читай далі' },
  pl: { quizLabel: 'Szybkie sprawdzenie', showAnswer: 'Pokaż odpowiedź', readNext: 'Czytaj dalej' },
};

function parseArgs(argv) {
  const out = { root: process.cwd() };
  for (let i = 0; i < argv.length; i += 2) {
    const [flag, value] = [argv[i], argv[i + 1]];
    assert.ok(flag === '--input' || flag === '--root', `Unknown argument: ${flag}`);
    assert.ok(value && !value.startsWith('--'), `Missing value for ${flag}`);
    out[flag.slice(2)] = path.resolve(value);
  }
  assert.ok(out.input, '--input DIRECTORY is required');
  return out;
}

const read = (file) => fs.readFileSync(file, 'utf8');
const routeOf = (lang, slug) => (lang === 'en' ? `blog/${slug}` : `${lang}/blog/${slug}`);

function assertSafe(value, where) {
  if (typeof value === 'string') {
    assert.ok(!/<\s*[a-z!/?]/i.test(value), `${where}: raw HTML is not allowed`);
    assert.ok(!/private[\s_-]*page/i.test(value), `${where}: private Page marker`);
    assert.ok(!/chatgpt\.com\/space/i.test(value), `${where}: chatgpt.com/space link is not allowed`);
    assert.ok(!/\bDRAFT\b|\[draft\]|draft[\s_-]*marker/i.test(value), `${where}: draft marker`);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) assertSafe(child, `${where}.${key}`);
  }
}

function loadRecord(input, lang, slug) {
  const name = `legacy${lang[0].toUpperCase()}${lang.slice(1)}--${slug}.json`;
  const record = JSON.parse(read(path.join(input, name)).replace(/^\uFEFF/, ''));
  for (const key of ['slug', 'level', 'title', 'seo', 'meta', 'excerpt', 'blocks']) {
    assert.ok(record[key] != null, `${name}: missing ${key}`);
  }
  assert.equal(record.slug, slug, `${name}: slug mismatch`);
  assert.equal(typeof record.level, 'string', `${name}: level must be a string`);
  assert.ok(Array.isArray(record.blocks) && record.blocks.length >= 3, `${name}: blocks too short`);
  assertSafe(record, name);
  return record;
}

function blockText(block) {
  if (typeof block === 'string') return block;
  if (Array.isArray(block)) return block.map(blockText).join('\n');
  const text = block?.markdown ?? block?.text ?? block?.content ?? block?.items;
  assert.ok(text != null, `Unsupported block shape: ${JSON.stringify(block)}`);
  return blockText(text);
}

const linesOf = (record) => record.blocks.flatMap((b) => blockText(b).split(/\r?\n/)).map((l) => l.trim());
const plain = (text) => text.replace(/\*\*|__|`/g, '').trim();

function quickChecks(lines) {
  const groups = [];
  let current = null;
  for (const line of lines) {
    if (/^\*\*Quick check [123]\.\*\*/.test(line)) {
      current = { prompt: line, options: [] };
      groups.push(current);
      continue;
    }
    if (!current || !line) continue;
    const option = line.match(/^\d+[.)]\s+(.+)$/);
    if (option) current.options.push(option[1]);
    else if (current.options.length) current = null;
  }
  return groups;
}

function gameUrls(record) {
  const text = blockText(record.blocks.at(-3));
  const found = [...text.matchAll(/\]\(([^)\s]+)\)|(https?:\/\/[^\s)\]]+)/g)].map((m) => m[1] ?? m[2].replace(/[.,;]+$/, ''));
  assert.ok(found.length, `${record.slug}: no game URL in third-last block`);
  return [...new Set(found)];
}

function makeLinkTransform(origin, lang, route) {
  const relative = (target) => path.posix.relative(route, target) || '.';
  return (href) => {
    if (href.startsWith('#')) return href;
    // Relative source links are resolved against the site root.
    const url = new URL(href, `${origin}/`);
    if (url.origin !== origin) return href;
    const pathname = url.pathname.replace(/^\//, '');
    const suffix = url.search + url.hash;
    const article = pathname.match(/^blog\/([^/]+)\/(?:index\.html)?$/);
    if (article && LOCALIZED.has(article[1])) return `${relative(`${routeOf(lang, article[1])}/index.html`)}${suffix}`;
    if (pathname === 'blog/' || pathname === 'blog/index.html') {
      return `${relative(lang === 'en' ? 'blog/index.html' : `${lang}/blog/index.html`)}${suffix}`;
    }
    if (pathname === '') return `${relative('index.html')}${suffix}`;
    const target = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    return `${relative(target)}${suffix}`;
  };
}

const LD_RE = /(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi;

function walk(node, visit) {
  if (!node || typeof node !== 'object') return;
  visit(node);
  for (const child of Object.values(node)) walk(child, visit);
}

const isType = (node, type) => [node['@type']].flat().includes(type);

function priorDatePublished(html) {
  let date;
  for (const match of html.matchAll(LD_RE)) {
    walk(JSON.parse(match[2]), (node) => {
      if (isType(node, 'BlogPosting') && node.datePublished) date = node.datePublished;
    });
  }
  return date;
}

function replaceRequired(html, regex, replacement, label) {
  assert.ok(regex.test(html), `Template is missing ${label}`);
  regex.lastIndex = 0;
  return html.replace(regex, replacement);
}

function setMeta(html, attr, name, value, required) {
  const regex = new RegExp(`(<meta\\b[^>]*\\b${attr}=["']${name}["'][^>]*\\bcontent=")[^"]*(")`, 'i');
  if (!required && !regex.test(html)) return html;
  return replaceRequired(html, regex, (_, a, b) => `${a}${escapeHtml(value)}${b}`, `meta ${name}`);
}

function renderPage({ template, lang, slug, record, config, datePublished }) {
  const seoTitle = record.seo;
  const description = record.meta;

  let html = template.replaceAll(TEMPLATE_SLUG, slug);
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(seoTitle)}</title>`, 'title');
  html = setMeta(html, 'name', 'description', description, true);
  html = setMeta(html, 'property', 'og:title', seoTitle, true);
  html = setMeta(html, 'property', 'og:description', description, true);
  html = setMeta(html, 'name', 'twitter:title', seoTitle, false);
  html = setMeta(html, 'name', 'twitter:description', description, false);
  html = setMeta(html, 'property', 'article:published_time', datePublished ?? '', false);
  html = replaceRequired(html, /(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/i, (_, a, b) => `${a}${escapeHtml(record.title)}${b}`, 'h1');
  html = replaceRequired(html, /(<span\b[^>]*class="[^"]*\bsd-badge\b[^"]*"[^>]*>)[\s\S]*?(<\/span>)/i,
    (_, a, b) => `${a}${escapeHtml(record.level)}${b}`, 'span.sd-badge');

  let postings = 0;
  let crumbs = 0;
  html = html.replace(LD_RE, (_, open, json, close) => {
    const data = JSON.parse(json);
    walk(data, (node) => {
      if (isType(node, 'BlogPosting')) {
        postings++;
        node.headline = record.title;
        node.description = description;
        node.educationalLevel = record.level.split(/[–-]/);
        // Never carry the template article's dates over.
        delete node.datePublished;
        delete node.dateModified;
        if (datePublished) node.datePublished = datePublished;
      }
      if (isType(node, 'BreadcrumbList') && node.itemListElement?.[2]) {
        crumbs++;
        node.itemListElement[2].name = record.title;
      }
    });
    return `${open}${JSON.stringify(data).replace(/</g, '\\u003c')}${close}`;
  });
  assert.ok(postings === 1 && crumbs === 1, `${lang}/${slug}: expected one BlogPosting and one breadcrumb`);

  const body = /(<nav\b[^>]*class="[^"]*\bblog-languages\b[^"]*"[^>]*>[\s\S]*?<\/nav>)[\s\S]*?(<\/main>)/i;
  const rendered = renderLegacyBody(record, config);
  assert.ok(typeof rendered === 'string' && rendered.trim(), `${lang}/${slug}: empty body`);
  html = replaceRequired(html, body, (_, nav, end) => `${nav}\n${rendered}\n${end}`, 'nav.blog-languages … </main>');

  const quizSrc = path.posix.relative(routeOf(lang, slug), 'blog/quiz.js');
  html = html.replace(/[ \t]*<script\b[^>]*src=["'][^"']*\bquiz\.js["'][^>]*>\s*<\/script>\r?\n?/gi, '');
  html = replaceRequired(html, /<\/body>/i, () => `<script src="${quizSrc}" defer></script>\n</body>`, '</body>');
  return html;
}

function main() {
  const { input, root } = parseArgs(process.argv.slice(2));
  assert.ok(fs.existsSync(path.join(root, 'blog', 'quiz.js')), 'blog/quiz.js not found under --root');
  const pages = [];

  SLUGS.forEach((slug, s) => {
    const records = Object.fromEntries(LANGS.map((lang) => [lang, loadRecord(input, lang, slug)]));
    const enRecord = records.en;
    const enLines = linesOf(enRecord);
    const bullets = enLines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());
    const examplePrefixes = bullets.filter((l) => l.includes(' — ')).map((l) => l.split(' — ')[0].trim());
    const patterns = bullets.filter((l) => l.includes(' | '));
    const games = gameUrls(enRecord);
    const enGroups = quickChecks(enLines);
    assert.equal(enGroups.length, 3, `en/${slug}: expected 3 Quick checks, got ${enGroups.length}`);
    enGroups.forEach((group, q) => assert.ok(group.options.length >= 2, `en/${slug} Q${q + 1}: fewer than 2 options`));
    const options = enGroups.map((group) => group.options);
    const enPage = path.join(root, routeOf('en', slug), 'index.html');
    assert.ok(fs.existsSync(enPage), `Existing English page missing: ${enPage}`);
    const enDate = priorDatePublished(read(enPage));

    for (const lang of LANGS) {
      const record = records[lang];
      assert.equal(record.level, enRecord.level, `${lang}/${slug}: level differs from EN record`);
      const route = routeOf(lang, slug);
      const template = read(path.join(root, routeOf(lang, TEMPLATE_SLUG), 'index.html'));
      const canonical = template.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["'](https?:\/\/[^"']+)["']/i);
      assert.ok(canonical, `${lang}: template has no absolute canonical URL`);
      const linkTransform = makeLinkTransform(new URL(canonical[1]).origin, lang, route);

      const config = {
        lang, examplePrefixes, patterns, options,
        answerIndices: INDICES[s], answerKeys: KEYS[s],
        gameUrls: games, gameHrefs: games.map(linkTransform), linkTransform,
        ...LABELS[lang],
      };
      const html = renderPage({ template, lang, slug, record, config, datePublished: lang === 'en' ? enDate : undefined });
      pages.push({ lang, file: path.join(root, route, 'index.html'), html });
    }
  });

  assert.equal(pages.length, 20);
  assert.equal(new Set(pages.map((p) => p.file)).size, 20);

  for (const { lang, file, html } of pages) {
    if (lang !== 'en') fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html.replace(/\r\n/g, '\n'), 'utf8');
    console.log(path.relative(root, file));
  }
}

main();
