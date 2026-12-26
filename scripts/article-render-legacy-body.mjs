import { escapeHtml, renderInline } from './article-render-inline.mjs';

const QUIZ_RE = /^\*\*((?:Quick check|Prøv selv|Перевірка|Szybkie sprawdzenie) ([1-9])\.)\*\*\s*(.*)$/u;
const ANSWER_RE = /^\*\*(?:Answer|Svar|Відповідь|Odpowiedź):\*\*\s*(.*)$/u;
const OPTION_RE = /^([1-9])\.\s+(.+)$/u;
const LINK_RE = /\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^()\s]+)\)/gu;
// Deliberately small: tokens that can also be objects (den, det, de) get no role.
const SUBJECTS = new Set(['jeg', 'Jeg', 'du', 'Du', 'han', 'Han', 'hun', 'Hun', 'vi', 'Vi', 'man', 'Man']);
const VERBS = new Set(['er', 'var', 'har', 'havde', 'spiser', 'bor', 'går', 'kommer', 'drikker', 'læser', 'arbejder', 'kan', 'vil', 'skal', 'må']);

function need(condition, message) {
  if (!condition) throw new Error(`renderLegacyBody: ${message}`);
}

const isText = (value) => typeof value === 'string' && value.trim() !== '';

function validateConfig(config) {
  need(config && typeof config === 'object', 'missing config');
  for (const key of ['lang', 'quizLabel', 'showAnswer', 'readNext']) need(isText(config[key]), `config.${key} must be a non-empty string`);
  need(typeof config.linkTransform === 'function', 'config.linkTransform must be a function');
  for (const key of ['examplePrefixes', 'patterns', 'gameUrls', 'gameHrefs']) {
    need(Array.isArray(config[key]) && config[key].every(isText), `config.${key} must be an array of strings`);
  }
  need(config.gameUrls.length > 0 && config.gameUrls.length === config.gameHrefs.length, 'gameUrls and gameHrefs must be non-empty and parallel');
  need(config.gameHrefs.every((href) => !/^(?:[a-z][a-z0-9+.-]*:|\/)/iu.test(href)), 'gameHrefs must be relative');
  for (const key of ['options', 'answerIndices', 'answerKeys']) need(Array.isArray(config[key]) && config[key].length === 3, `config.${key} must have 3 entries`);
}

function splitRow(line) {
  need(line.startsWith('|') && line.endsWith('|') && line.length > 1, `malformed table row: ${line}`);
  return line.slice(1, -1).split(/(?<!\\)\|/u).map((cell) => cell.trim().replace(/\\\|/gu, '|'));
}

function renderTable(lines, inline) {
  need(lines.length >= 3, 'table needs a header, delimiter and body');
  const [head, delimiter, ...body] = lines.map(splitRow);
  need(delimiter.length === head.length && delimiter.every((cell) => /^:?-+:?$/u.test(cell)), 'malformed table delimiter');
  need(body.every((row) => row.length === head.length), 'table column count mismatch');
  const th = head.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('');
  const rows = body.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('\n');
  return `<div class="table-wrap"><table class="cheat">\n<thead><tr>${th}</tr></thead>\n<tbody>\n${rows}\n</tbody>\n</table></div>`;
}

function renderFormula(pattern) {
  const items = pattern.split('|').map((part) => {
    const token = part.trim();
    need(token !== '', `empty formula slot: ${pattern}`);
    const role = VERBS.has(token) ? ' slot--verb' : SUBJECTS.has(token) ? ' slot--subj' : '';
    return `<li><span class="slot${role}" lang="da">${escapeHtml(token)}</span></li>`;
  });
  return `<ul class="formula">\n${items.join('\n')}\n</ul>`;
}

function renderQuiz(quiz, index, config, inline) {
  const n = index + 1;
  const expected = config.options[index];
  const answer = config.answerIndices[index];
  const key = config.answerKeys[index];
  need(quiz.number === n, `quiz ${n} is out of order`);
  need(quiz.question.length > 0, `quiz ${n} has no question`);
  need(quiz.options.length >= 2 && quiz.options.length <= 3, `quiz ${n} needs 2–3 options`);
  need(Array.isArray(expected) && expected.length === quiz.options.length && expected.every((option, i) => option === quiz.options[i]), `quiz ${n} options differ from config`);
  need(Number.isInteger(answer) && answer >= 0 && answer < quiz.options.length, `quiz ${n} answer index out of range`);
  need(isText(key) && quiz.feedback.startsWith(key), `quiz ${n} answer key mismatch`);
  const why = inline(quiz.feedback);
  const buttons = quiz.options.map((option) => `<button type="button" lang="da">${escapeHtml(option)}</button>`).join('\n');
  return `<div class="quiz" data-answer="${answer}">
<p class="q-label">${escapeHtml(`${config.quizLabel} ${n}`)}</p>
<p class="q">${inline(quiz.question.join(' '))}</p>
<div class="opts">
${buttons}
</div>
<p class="why" hidden>${why}</p>
<details class="nojs"><summary>${escapeHtml(config.showAnswer)}</summary><p>${why}</p></details>
</div>`;
}

function renderCta(block, config, inline) {
  const used = [...block.matchAll(LINK_RE)].map((match) => {
    const i = config.gameUrls.indexOf(match[2]);
    need(i !== -1, `unapproved game URL: ${match[2]}`);
    return i;
  });
  need(config.gameUrls.every((_, i) => used.includes(i)), 'CTA is missing a configured game link');
  const html = renderInline(block.replace(/\s*\n\s*/gu, ' '), (url) => {
    const i = config.gameUrls.indexOf(url);
    need(i !== -1, `unapproved game URL: ${url}`);
    return config.gameHrefs[i];
  });
  let seen = 0;
  const out = html.replace(/<a\b[^>]*>/gu, () => {
    need(seen < used.length, 'unexpected link in CTA');
    return `<a href="${escapeHtml(config.gameHrefs[used[seen++]])}" data-blog-locale="${escapeHtml(config.lang)}">`;
  });
  need(seen === used.length, 'CTA link was not rendered');
  return `<div class="learner-cta"><p>${out}</p></div>`;
}

// Renders free-form lines as paragraphs and lists without dropping text.
function renderLines(lines, inline) {
  const out = [];
  let items = [];
  const flush = () => {
    if (items.length) out.push(`<ul>\n${items.join('\n')}\n</ul>`);
    items = [];
  };
  for (const line of lines) {
    need(!line.startsWith('#') && !line.startsWith('|'), `unexpected markup in closing block: ${line}`);
    if (line.startsWith('- ')) items.push(`<li>${inline(line.slice(2))}</li>`);
    else {
      flush();
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  flush();
  return out.join('\n');
}

const toLines = (block) => block.split(/\r?\n/u).map((line) => line.trim()).filter(Boolean);
const plainLabel = (line) => line.replace(/^##\s+/u, '').replace(/\*\*/gu, '').replace(/:$/u, '').trim();

export function renderLegacyBody(record, config) {
  validateConfig(config);
  need(record && Array.isArray(record.blocks) && record.blocks.length > 3 && record.blocks.every(isText), 'record.blocks must be non-empty strings');
  const inline = (text) => renderInline(text, config.linkTransform);
  const [ctaBlock, relatedBlock, footerBlock] = record.blocks.slice(-3);

  const out = [];
  let list = null;
  let quiz = null;
  let quizCount = 0;
  let exampleCount = 0;
  let patternCount = 0;
  const flushList = () => {
    if (list) out.push(`<ul${list.cls ? ` class="${list.cls}"` : ''}>\n${list.items.join('\n')}\n</ul>`);
    list = null;
  };
  const addItem = (cls, item) => {
    if (list && list.cls !== cls) flushList();
    list ??= { cls, items: [] };
    list.items.push(item);
  };

  for (const block of record.blocks.slice(0, -3)) {
    const lines = toLines(block);
    if (lines[0].startsWith('|')) {
      need(!quiz, 'table inside an unfinished quiz');
      flushList();
      out.push(renderTable(lines, inline));
      continue;
    }
    let paragraph = [];
    const flushParagraph = () => {
      if (!paragraph.length) return;
      flushList();
      out.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    };
    for (const line of lines) {
      let match;
      if (quiz) {
        if ((match = line.match(ANSWER_RE))) {
          quiz.feedback = match[1];
          out.push(renderQuiz(quiz, quizCount, config, inline));
          quizCount += 1;
          quiz = null;
        } else if ((match = line.match(OPTION_RE))) {
          need(Number(match[1]) === quiz.options.length + 1, `misnumbered quiz option: ${line}`);
          quiz.options.push(match[2]);
        } else {
          need(!quiz.options.length && !/^(?:#|\||- )/u.test(line) && !QUIZ_RE.test(line), `unexpected line in quiz: ${line}`);
          quiz.question.push(line);
        }
      } else if ((match = line.match(QUIZ_RE))) {
        flushParagraph();
        flushList();
        need(quizCount < 3, 'more than 3 quizzes');
        quiz = { number: Number(match[2]), question: match[3] ? [match[3]] : [], options: [] };
      } else if (line.startsWith('## ')) {
        flushParagraph();
        flushList();
        out.push(`<h2>${inline(line.slice(3))}</h2>`);
      } else if (line.startsWith('### ')) {
        flushParagraph();
        flushList();
        out.push(`<h3>${inline(line.slice(4))}</h3>`);
      } else if (line.startsWith('- ')) {
        flushParagraph();
        const text = line.slice(2).trim();
        const prefix = config.examplePrefixes[exampleCount];
        if (prefix !== undefined && text.startsWith(prefix)) {
          const explanation = text.slice(prefix.length).trim();
          const support = explanation === '' ? '' : ` <span class="en">${inline(explanation)}</span>`;
          addItem('ex', `<li><span class="da" lang="da">${escapeHtml(prefix)}</span>${support}</li>`);
          exampleCount += 1;
        } else if (text.includes('|')) {
          const pattern = config.patterns[patternCount]?.replace(/^- /u, '');
          need(text === pattern, `unexpected formula: ${text}`);
          flushList();
          out.push(renderFormula(text));
          patternCount += 1;
        } else {
          addItem('', `<li>${inline(text)}</li>`);
        }
      } else {
        need(!/^(?:#|\||\*\*(?:Answer|Svar|Відповідь|Odpowiedź):)/u.test(line), `unexpected markup: ${line}`);
        paragraph.push(line);
      }
    }
    flushParagraph();
  }
  flushList();
  need(!quiz, 'unfinished quiz');
  need(quizCount === 3, `expected 3 quizzes, found ${quizCount}`);
  need(exampleCount === config.examplePrefixes.length, `matched ${exampleCount} of ${config.examplePrefixes.length} examples`);
  need(patternCount === config.patterns.length, `matched ${patternCount} of ${config.patterns.length} formulas`);

  out.push(renderCta(ctaBlock.trim(), config, inline));

  const related = toLines(relatedBlock);
  if (plainLabel(related[0]) === plainLabel(config.readNext)) related.shift();
  need(related.some((line) => line.match(LINK_RE)), 'read-next block has no links');
  out.push(`<section class="related" aria-labelledby="rel">\n<h2 id="rel">${escapeHtml(config.readNext)}</h2>\n${renderLines(related, inline)}\n</section>`);

  const footer = toLines(footerBlock);
  need(footer.some((line) => line.match(LINK_RE)), 'footer has no links');
  // A link two or more levels up, to the folder or its index.html, is the game root.
  const foot = renderLines(footer, inline).replace(/<a\b(?![^>]*data-blog-locale)([^>]*href="(?:\.\.\/){2,}(?:index\.html)?"[^>]*)>/gu,
    (_, attributes) => `<a${attributes} data-blog-locale="${escapeHtml(config.lang)}">`);
  out.push(`<div class="blog-foot">\n${foot}\n</div>`);

  return out.join('\n');
}
