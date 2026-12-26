#!/usr/bin/env node
// Renders the approved learner articles into the existing blog pages.
// Usage: node scripts/render-approved-learner-articles.mjs --input DIRECTORY [--root DIRECTORY]
// All pages are planned and validated in memory before anything is written.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { renderLearnerBody } from './article-render-learner-body.mjs';
import { escapeHtml } from './article-render-inline.mjs';

const LANGS = ['da', 'en', 'uk', 'pl'];
const COUNT = 10;
const FIXTURE = 'tests/fixtures/learner-article-assessment.json';
const FIXTURE_ARRAYS = ['slugs', 'games', 'questions', 'answers', 'examples', 'levels'];
const RECORD_KEYS = ['slug', 'level', 'title', 'seo', 'meta', 'excerpt', 'blocks'];
const ORIGINAL_LABELS = {
  da: 'Oprindelige danske svar',
  en: 'Original Danish answers',
  uk: 'Оригінальні данські відповіді',
  pl: 'Oryginalne odpowiedzi po duńsku',
};
const PRIVATE_TEXT = /notion\.(?:so|site)|chatgpt\.com\/space|\bpage[ _-]?ids?\b|\b[0-9a-f]{32}\b|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;

function parseArgs(argv) {
  const args = { root: process.cwd() };
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i];
    const value = argv[i + 1];
    assert.ok(flag === '--input' || flag === '--root', `Unknown argument: ${flag}`);
    assert.ok(value && !value.startsWith('--'), `Missing value for ${flag}`);
    args[flag.slice(2)] = path.resolve(value);
  }
  assert.ok(args.input, '--input DIRECTORY is required');
  return args;
}

const readText = (file) => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const readJson = (file) => JSON.parse(readText(file));

function replaceOnce(html, regex, replacer, label) {
  const global = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`);
  const count = [...html.matchAll(global)].length;
  assert.equal(count, 1, `${label}: expected exactly 1 match, found ${count}`);
  return html.replace(regex, replacer);
}

function setMeta(html, attribute, key, value, label) {
  const tag = new RegExp(`<meta\\b[^>]*\\b${attribute}="${key}"[^>]*>`, 'i');
  return replaceOnce(html, tag, (found) => replaceOnce(
    found,
    /(\scontent=)"[^"]*"/i,
    (_, prefix) => `${prefix}"${escapeHtml(value)}"`,
    `${label} content`,
  ), label);
}

function decodeEntities(text) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, body) => {
    if (body[0] !== '#') return named[body.toLowerCase()] ?? whole;
    const hex = body[1].toLowerCase() === 'x';
    return String.fromCodePoint(parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10));
  });
}

function extractSummary(html, label) {
  const found = [...html.matchAll(/<details\b[^>]*\bclass="learner-answers"[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>/g)];
  assert.ok(found.length >= 1, `${label}: learner-answers summary not found`);
  const summaries = new Set(found.map((match) => decodeEntities(match[1].replace(/<[^>]*>/g, '')).trim()));
  assert.equal(summaries.size, 1, `${label}: conflicting learner-answers summaries`);
  const [summary] = summaries;
  assert.ok(summary, `${label}: empty learner-answers summary`);
  return summary;
}

function updateJsonLd(html, record, label) {
  let postings = 0;
  let breadcrumbs = 0;

  const visit = (node) => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (!node || typeof node !== 'object') return;
    const types = [].concat(node['@type'] ?? []);
    if (types.includes('BlogPosting')) {
      postings += 1;
      node.headline = record.title;
      node.description = record.meta;
    }
    if (types.includes('BreadcrumbList')) {
      breadcrumbs += 1;
      const third = node.itemListElement?.[2];
      assert.ok(third, `${label}: BreadcrumbList has no third item`);
      third.name = record.title;
    }
    visit(node['@graph']);
  };

  const result = html.replace(
    /(<script\b[^>]*\btype="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g,
    (_, open, body, close) => {
      const data = JSON.parse(body);
      visit(data);
      const lead = body.match(/^\s*/)[0];
      const tail = body.match(/\s*$/)[0];
      const indent = body.trim().includes('\n') ? 2 : 0;
      const json = JSON.stringify(data, null, indent).replace(/</g, '\\u003c');
      return `${open}${lead}${json}${tail}${close}`;
    },
  );

  assert.equal(postings, 1, `${label}: expected exactly 1 BlogPosting, found ${postings}`);
  assert.equal(breadcrumbs, 1, `${label}: expected exactly 1 BreadcrumbList, found ${breadcrumbs}`);
  return result;
}

function loadRecord(input, lang, slug, level) {
  const name = `${lang}--${slug}.json`;
  const record = readJson(path.join(input, name));
  assert.deepEqual(Object.keys(record).sort(), [...RECORD_KEYS].sort(), `${name}: unexpected schema`);
  assert.equal(record.slug, slug, `${name}: slug mismatch`);
  assert.equal(record.level, level, `${name}: level mismatch`);
  for (const key of ['title', 'seo', 'meta', 'excerpt']) {
    assert.ok(typeof record[key] === 'string' && record[key].trim(), `${name}: ${key} must be a non-empty string`);
  }
  assert.ok(Array.isArray(record.blocks) && record.blocks.length, `${name}: blocks must be a non-empty array`);
  assert.doesNotMatch(JSON.stringify(record), PRIVATE_TEXT, `${name}: private text or page ID`);
  return record;
}

function renderPage({ root, input, fixture, lang, index }) {
  const slug = fixture.slugs[index];
  const game = fixture.games[index];
  const label = `${lang}/${slug}`;
  const record = loadRecord(input, lang, slug, fixture.levels[index]);
  const segments = lang === 'en' ? ['blog', slug] : [lang, 'blog', slug];
  const file = path.join(root, ...segments, 'index.html');
  let html = readText(file);

  const body = renderLearnerBody(record, {
    lang,
    summary: extractSummary(html, label),
    originalAnswer: fixture.answers[index],
    originalLabel: ORIGINAL_LABELS[lang],
    gameHref: `${'../'.repeat(segments.length)}${game}/index.html`,
    gameUrl: `https://sjovtdansk.dk/${game}/index.html`,
    linkTransform: (url) => url,
    questions: fixture.questions[index],
    examples: fixture.examples[index],
  });
  assert.ok(typeof body === 'string' && body.trim(), `${label}: empty rendered body`);
  assert.doesNotMatch(body, PRIVATE_TEXT, `${label}: private text or page ID in body`);

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(record.seo)}</title>`, `${label} title`);
  html = setMeta(html, 'name', 'description', record.meta, `${label} description`);
  html = setMeta(html, 'property', 'og:title', record.seo, `${label} og:title`);
  html = setMeta(html, 'property', 'og:description', record.meta, `${label} og:description`);
  html = replaceOnce(
    html,
    /(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/,
    (_, open, close) => `${open}${escapeHtml(record.title)}${close}`,
    `${label} h1`,
  );
  html = updateJsonLd(html, record, label);
  html = replaceOnce(
    html,
    /(<nav\b[^>]*\bclass="blog-languages"[^>]*>(?:(?!<\/nav>)[\s\S])*<\/nav>)(?:(?!<nav\b[^>]*\bclass="blog-languages")[\s\S])*?(?=<section class="related" aria-labelledby="rel">)/,
    (_, nav) => `${nav}\n${body.replace(/\r\n?/g, '\n').trim()}\n`,
    `${label} article body`,
  );

  return { file, html };
}

function main() {
  const { root, input } = parseArgs(process.argv.slice(2));
  const fixture = readJson(path.join(root, FIXTURE));
  for (const key of FIXTURE_ARRAYS) {
    assert.ok(Array.isArray(fixture[key]) && fixture[key].length === COUNT, `${FIXTURE}: ${key} must have ${COUNT} entries`);
  }
  assert.equal(new Set(fixture.slugs).size, COUNT, `${FIXTURE}: duplicate slugs`);

  const plan = LANGS.flatMap((lang) => fixture.slugs.map(
    (_, index) => renderPage({ root, input, fixture, lang, index }),
  ));
  assert.equal(plan.length, LANGS.length * COUNT);

  for (const { file, html } of plan) fs.writeFileSync(file, html, 'utf8');
  console.log(`Rendered ${plan.length} learner article pages.`);
}

main();
