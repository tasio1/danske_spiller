import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.resolve(root, file), 'utf8');

const fixture = JSON.parse(read('tests/fixtures/approved-article-release.json'));
assert.ok(fixture['en--telling-the-time'], 'article fixture with key en--telling-the-time not found');
const originals = JSON.parse(read('tests/fixtures/learner-article-assessment.json'));
assert.ok((originals.slugs && originals.answers) || (originals.en?.slugs && originals.en?.answers), 'original answers fixture {slugs, answers} not found');

const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', rarr: '→', larr: '←', hellip: '…', middot: '·', aelig: 'æ', oslash: 'ø', aring: 'å', AElig: 'Æ', Oslash: 'Ø', Aring: 'Å', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', bdquo: '„', times: '×' };
const decode = (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => {
  if (e[0] !== '#') return named[e] ?? m;
  return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
});
const squash = (s) => s.replace(/\s+/g, ' ').trim();
const text = (html) => squash(decode(html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, '')));
const md = (s) => squash(decode(s
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/^\s*(#{1,6}|>|-|\d+\.)\s+/gm, '')
  .replace(/\*\*|`/g, '')
  .replace(/(^|[^\w*])\*([^*\n]+)\*/g, '$1$2')));
const all = (re, s) => [...s.matchAll(re)];
const texts = (re, s) => all(re, s).map((m) => text(m[1]));
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
  return m ? decode(m[1]) : undefined;
};

const legacySlugs = ['danish-inversion', 'og-fordi-derfor', 'ikke-in-subordinate-clauses', 'sin-or-hans', 'har-or-er-perfect'];
const legacyIndices = [[1, 1, 1], [1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 0, 1]];
const quizMarker = /^\*\*(?:Quick check|Prøv selv|Перевірка|Szybkie sprawdzenie) \d+\.\*\*\s*/;
const answerMarker = /^\*\*(?:Answer|Svar|Відповідь|Odpowiedź):\*\*\s*/;

function sourceQuizzes(lines, ctx) {
  const quizzes = [];
  const used = new Set();
  let quiz = null;
  lines.forEach((line, i) => {
    if (quizMarker.test(line)) {
      quiz = { q: [line.replace(quizMarker, '')].filter(Boolean), options: [], feedback: null };
      quizzes.push(quiz);
      used.add(i);
    } else if (quiz) {
      used.add(i);
      if (answerMarker.test(line)) {
        quiz.feedback = md(line.replace(answerMarker, ''));
        quiz = null;
      } else if (/^\d+\. /.test(line)) quiz.options.push(md(line));
      else quiz.q.push(line);
    }
  });
  for (const q of quizzes) assert.ok(q.options.length && q.feedback, `${ctx}: incomplete source quiz`);
  return { quizzes, used };
}

const totals = { pages: 0, questions: 0, options: 0, quizzes: 0, formulas: 0, rows: 0, examples: 0 };
let regularExamples = 0;
const siteRoot = (u) => {
  const x = new URL(u);
  if (x.origin === 'https://sjovtdansk.dk' && x.pathname === '/index.html') x.pathname = '/';
  return x.href;
};
const archive = {};
const canonicals = new Set();

for (const [key, record] of Object.entries(fixture)) {
  const lang = key.split('--')[0].replace(/^legacy/, '').toLowerCase();
  const { slug, level, title, seo, meta, excerpt, blocks } = record;
  const ctx = `${lang}/${slug}`;
  const legacy = key.startsWith('legacy');
  const file = `${lang === 'en' ? '' : `${lang}/`}blog/${slug}/index.html`;
  const html = read(file);
  const forbidden = [
    [/chatgpt\.com|chat\.openai\.com/i, 'chatgpt URL'],
    [/https?:\/\/[^\s"'<>]*\bspace\b[^\s"'<>]*/i, 'space URL'],
    [/file:\/\/|localhost|127\.0\.0\.1|\b[A-Z]:\\|\/Users\//, 'private local URL or path'],
    [/\b(?:draft|QA|TODO|FIXME|TBD|lorem ipsum|placeholder)\b/i, 'draft/QA marker'],
  ];
  for (const [re, label] of forbidden) assert.ok(!re.test(html), `${ctx}: ${label}: ${html.match(re)?.[0]}`);
  totals.pages++;
  (archive[lang] ??= []).push({ slug, level, title, excerpt });

  const htmlTag = html.match(/<html\b[^>]*>/)?.[0] ?? '';
  assert.equal(attr(htmlTag, 'lang'), lang, `${ctx}: html lang`);
  assert.equal(text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''), squash(seo), `${ctx}: title`);
  const description = html.match(/<meta\b[^>]*name="description"[^>]*>/)?.[0] ?? '';
  assert.equal(attr(description, 'content'), meta, `${ctx}: description`);
  assert.deepEqual(texts(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g, html), [squash(title)], `${ctx}: H1`);
  assert.deepEqual(texts(/<span class="sd-badge">([\s\S]*?)<\/span>/g, html), [squash(level)], `${ctx}: sd-badge level`);

  const canonical = attr(html.match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  assert.ok(canonical, `${ctx}: canonical`);
  canonicals.add(canonical);

  const base = 'https://sjovtdansk.dk/';
  const localeUrl = (l) => `${base}${l === 'en' ? '' : `${l}/`}blog/${slug}/index.html`;
  assert.equal(canonical, `${base}${file}`, `${ctx}: canonical exact`);
  const alternates = all(/<link\b[^>]*rel="alternate"[^>]*>/g, html).map((m) => m[0]).filter((t) => attr(t, 'hreflang'));
  assert.deepEqual(
    alternates.map((t) => [attr(t, 'hreflang'), attr(t, 'href')]),
    [['da', localeUrl('da')], ['en', localeUrl('en')], ['uk', localeUrl('uk')], ['pl', localeUrl('pl')], ['x-default', localeUrl('da')]],
    `${ctx}: hreflang links`,
  );
  const navs = all(/<nav class="blog-languages"[^>]*>([\s\S]*?)<\/nav>/g, html);
  assert.equal(navs.length, 1, `${ctx}: blog-languages nav count`);
  const switches = all(/<a\b[^>]*>/g, navs[0][1]).map((m) => m[0]);
  assert.deepEqual(
    switches.map((t) => [attr(t, 'hreflang'), attr(t, 'lang'), new URL(attr(t, 'href'), canonical).href]),
    ['da', 'en', 'uk', 'pl'].map((l) => [l, l, localeUrl(l)]),
    `${ctx}: language switch links`,
  );
  const current = switches.filter((t) => attr(t, 'aria-current') !== undefined);
  assert.deepEqual(current.map((t) => [attr(t, 'aria-current'), attr(t, 'hreflang')]), [['page', lang]], `${ctx}: aria-current locale`);

  const lines = blocks.flatMap((b) => b.split('\n')).map((l) => l.trim()).filter(Boolean);
  const pageText = text(html);
  let used = new Set();

  if (legacy) {
    const source = sourceQuizzes(lines, ctx);
    used = source.used;
    const quizzes = all(/<div class="quiz" data-answer="(\d+)">([\s\S]*?)<\/details>/g, html);
    const expected = legacyIndices[legacySlugs.indexOf(slug)];
    assert.ok(expected, `${ctx}: unknown legacy slug`);
    assert.deepEqual(quizzes.map((m) => Number(m[1])), expected, `${ctx}: answer indices`);
    assert.equal(source.quizzes.length, quizzes.length, `${ctx}: quiz count`);
    quizzes.forEach(([, , body], i) => {
      const src = source.quizzes[i];
      const options = texts(/<button\b[^>]*\slang="da"[^>]*>([\s\S]*?)<\/button>/g, body);
      assert.deepEqual(options, src.options, `${ctx}: quiz ${i + 1} options`);
      for (const q of src.q) assert.ok(text(body).includes(md(q)), `${ctx}: quiz ${i + 1} question: ${q}`);
      const why = texts(/class="(?:[^"]* )?why(?: [^"]*)?"[^>]*>([\s\S]*?)<\/(?:p|div|span)>/g, body);
      assert.deepEqual(why, [src.feedback], `${ctx}: quiz ${i + 1} .why`);
      const nojs = body.match(/<details\b[^>]*class="(?:[^"]* )?nojs(?: [^"]*)?"[^>]*>([\s\S]*)$/)?.[1];
      assert.ok(nojs, `${ctx}: quiz ${i + 1} details.nojs`);
      const fallback = texts(/<p\b[^>]*>([\s\S]*?)<\/p>/g, nojs).join(' ');
      assert.ok(fallback.endsWith(src.feedback), `${ctx}: quiz ${i + 1} no-JS feedback`);
      totals.options += options.length;
      totals.quizzes++;
    });
  } else {
    const questions = texts(/<\w+\b(?=[^>]*\slang="da")[^>]*class="(?:[^"]* )?learner-question(?: [^"]*)?"[^>]*>([\s\S]*?)<\/(?:p|li|h3|h4|span|div)>/g, html);
    assert.deepEqual(questions, lines.filter((l) => /^\d+\. /.test(l)).map(md), `${ctx}: questions`);
    totals.questions += questions.length;

    const details = texts(/<details\b[^>]*>([\s\S]*?)<\/details>/g, html).join(' ');
    assert.ok(details && /<summary\b/.test(html), `${ctx}: native details`);
    const set = originals[lang]?.slugs ? originals[lang] : originals;
    assert.ok(set.slugs.includes(slug), `${ctx}: no original answers`);
    const answerDetails = html.match(/<details\b[^>]*class="learner-answers"[^>]*>[\s\S]*?<\/details>/)?.[0] ?? '';
    assert.ok(answerDetails, `${ctx}: learner-answers details`);
    const originalAnswers = [set.answers[set.slugs.indexOf(slug)]].flat();
    assert.deepEqual(
      texts(/<p class="learner-original-answer" lang="da">([\s\S]*?)<\/p>/g, answerDetails),
      originalAnswers.map(md),
      `${ctx}: original answer`,
    );
    const local = lines.filter((l) => /^\*\*[^*]*(?:Answer|Svar|Відповід|Odpowied)[^*]*\*\*/.test(l));
    assert.ok(local.length, `${ctx}: source answer block`);
    assert.deepEqual(
      texts(/<p class="learner-local-answer">([\s\S]*?)<\/p>/g, answerDetails),
      local.map(md),
      `${ctx}: local answer`,
    );
  }

  const bullets = lines.filter((l, i) => !used.has(i) && l.startsWith('- '));
  const isLink = (l) => /^- \[[^\]]+\]\([^)]+\)/.test(l);
  if (!legacy) {
    const examples = all(/<(ul|ol|div|section)\b[^>]*class="(?:[^"]* )?learner-examples(?: [^"]*)?"[^>]*>([\s\S]*?)<\/\1>/g, html)
      .flatMap((m) => texts(/<li\b(?=[^>]*\slang="da")[^>]*>([\s\S]*?)<\/li>/g, m[2]));
    const sourceExamples = bullets.filter((l) => !l.includes(' | ') && !l.includes(' — ') && !isLink(l)).map(md);
    assert.deepEqual(examples, sourceExamples, `${ctx}: examples`);
    regularExamples += examples.length;
  } else {
    for (const b of bullets.filter((l) => !l.includes(' | '))) {
      assert.ok(pageText.includes(md(b)), `${ctx}: legacy example line: ${b}`);
    }
    const master = fixture[`legacyEn--${slug}`];
    assert.ok(master, `${ctx}: legacy EN master`);
    const prefixes = master.blocks.flatMap((b) => b.split('\n')).map((l) => l.trim())
      .filter((l) => l.startsWith('- ') && l.includes(' — ')).map((l) => md(l.slice(2).split(' — ')[0]));
    const danish = texts(/<span class="da" lang="da">([\s\S]*?)<\/span>/g, html);
    assert.deepEqual(danish, prefixes, `${ctx}: legacy Danish prefixes`);
    totals.examples += prefixes.length;
  }

  if (lang === 'en') {
    const danish = texts(/<span class="da" lang="da">([\s\S]*?)<\/span>/g, html);
    for (const l of bullets.filter((b) => b.includes(' — ') && !isLink(b))) {
      const prefix = md(l.split(' — ')[0]);
      assert.ok(danish.includes(prefix), `${ctx}: Danish prefix: ${prefix}`);
    }
  }

  const formulas = all(/<ul\b[^>]*class="(?:[^"]* )?formula(?: [^"]*)?"[^>]*>([\s\S]*?)<\/ul>/g, html)
    .map((m) => texts(/<span\b[^>]*class="(?:[^"]* )?slot(?: [^"]*)?"[^>]*>([\s\S]*?)<\/span>/g, m[1]));
  const sourceFormulas = bullets.filter((l) => l.includes(' | ')).map((l) => l.slice(2).split(' | ').map(md));
  assert.deepEqual(formulas, sourceFormulas, `${ctx}: formulas`);
  totals.formulas += formulas.length;

  const sourceRows = blocks.filter((b) => b.trim().startsWith('|')).flatMap((b) => b.trim().split('\n')
    .filter((_, i) => i !== 1)
    .map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map(md)));
  const tables = all(/<table\b[^>]*class="(?:[^"]* )?cheat(?: [^"]*)?"[^>]*>([\s\S]*?)<\/table>/g, html);
  const rows = tables
    .flatMap((t) => all(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g, t[1]))
    .map((r) => texts(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g, r[1]));
  assert.deepEqual(rows, sourceRows, `${ctx}: table rows`);
  totals.rows += rows.length - tables.length;

  lines.forEach((line, i) => {
    if (used.has(i) || line.startsWith('|') || /^(-|\d+\.) /.test(line) || answerMarker.test(line)) return;
    assert.ok(pageText.includes(md(line)), `${ctx}: missing prose: ${line}`);
  });

  const hrefs = new Set(all(/<a\b[^>]*>/g, html)
    .map((m) => attr(m[0], 'href')).filter(Boolean)
    .map((h) => siteRoot(new URL(h, canonical).href)));
  for (const [, url] of all(/\[[^\]]+\]\(([^)\s]+)\)/g, blocks.join('\n'))) {
    const target = new URL(url, canonical);
    if (lang !== 'en' && target.origin === new URL(canonical).origin && target.pathname.startsWith('/blog/')) {
      target.pathname = `/${lang}${target.pathname}`;
    }
    assert.ok(hrefs.has(siteRoot(target.href)), `${ctx}: missing link ${target.href}`);
  }
}

for (const [lang, records] of Object.entries(archive)) {
  const file = `${lang === 'en' ? '' : `${lang}/`}blog/index.html`;
  const cards = all(/<a class="post-card" href="[^"]*">[\s\S]*?<\/a>/g, read(file)).map((m) => m[0]);
  assert.equal(cards.length, 15, `${lang} archive: card count`);
  assert.equal(records.length, 15, `${lang} archive: fixture count`);
  for (const { slug, level, title, excerpt } of records) {
    const card = cards.filter((c) => new RegExp(`href="(?:[^"]*/)?${slug}/(?:index\\.html)?"`).test(c));
    assert.equal(card.length, 1, `${lang}/${slug}: archive card`);
    for (const value of [level, title, excerpt]) {
      assert.ok(text(card[0]).includes(squash(value)), `${lang}/${slug}: archive card text: ${value}`);
    }
  }
}

const locs = texts(/<loc>([\s\S]*?)<\/loc>/g, read('sitemap.xml'));
assert.equal(locs.length, 100, 'sitemap: URL count');
assert.equal(new Set(locs).size, 100, 'sitemap: duplicate URL');
for (const loc of locs) {
  let file = decodeURIComponent(new URL(loc).pathname).slice(1);
  if (!file || file.endsWith('/')) file += 'index.html';
  assert.ok(fs.existsSync(path.join(root, file)), `sitemap: missing file for ${loc}`);
  if (file.endsWith('index.html')) {
    const tag = read(file).match(/<link\b[^>]*rel="canonical"[^>]*>/)?.[0] ?? '';
    assert.equal(attr(tag, 'href'), loc, `sitemap: canonical mismatch ${loc}`);
  }
}
for (const canonical of canonicals) assert.ok(locs.includes(canonical), `sitemap: missing ${canonical}`);

assert.deepEqual(totals, { pages: 60, questions: 120, options: 136, quizzes: 60, formulas: 36, rows: 100, examples: 224 });
console.log('article content parity OK', totals, { regularExamples });
