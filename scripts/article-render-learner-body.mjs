import { escapeHtml, renderInline } from "./article-render-inline.mjs";

const CTA_LABELS = ["**Spil:**", "**Game:**", "**Гра:**", "**Gra:**"];
const ANSWER_LABELS = ["**Svar:**", "**Answers:**", "**Відповіді:**", "**Odpowiedzi:**"];
const SMS_LABELS = ["**Besked A:**", "**Besked B:**"];
const DANISH_BLOCK_PREFIXES = [
  "**Besked A:**",
  "**Besked B:**",
  "Nora havde aftalt",
  "To venner svarede straks",
  "Lørdag tog Nora",
  "Forestil dig en dag, hvor undervisningen",
  "Du står ved busstoppestedet med ansigtet mod nord.",
  "Du får denne vejbeskrivelse:",
];

function fail(message) {
  throw new Error(`renderLearnerBody: ${message}`);
}

function startsWithAny(text, labels) {
  return labels.find((label) => text.startsWith(label)) ?? null;
}

function plain(text) {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|__|\*|_|`/g, "")
    .trim();
}

function isGloss(text) {
  return /^\*(?!\*)[\s\S]+\*$/.test(text) || /^_(?!_)[^_]+_$/.test(text);
}

function assertSame(actual, expected, what) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    fail(`${what} does not match config (got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)})`);
  }
}

export function renderLearnerBody(record, config) {
  const blocks = record.blocks;
  const inlineOptions = config.linkTransform;
  const out = [];
  const examples = [];
  const questions = [];
  let answerCount = 0;
  let ctaCount = 0;

  for (const block of blocks) {
    if (startsWithAny(block, ANSWER_LABELS)) answerCount += 1;
  }
  if (answerCount !== 1) fail(`expected exactly one answer block, found ${answerCount}`);

  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];

    if (block.startsWith("## ")) {
      out.push(`<h2>${renderInline(block.slice(3).trim(), inlineOptions)}</h2>`);
      i += 1;
      continue;
    }

    if (block.startsWith("- ")) {
      const items = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) {
        items.push(blocks[i].slice(2).trim());
        i += 1;
      }
      items.forEach((item) => examples.push(plain(item)));
      out.push(
        `<ul class="ex learner-examples">` +
          items.map((item) => `<li lang="da">${renderInline(item, inlineOptions)}</li>`).join("") +
          `</ul>`
      );
      continue;
    }

    if (/^[123]\. /.test(block)) {
      const group = [];
      while (i < blocks.length && /^[123]\. /.test(blocks[i])) {
        const number = Number(blocks[i][0]);
        const text = blocks[i].replace(/^[123]\. /, "").trim();
        i += 1;
        let gloss = null;
        if (i < blocks.length && isGloss(blocks[i])) {
          gloss = blocks[i].replace(/^[*_]|[*_]$/g, "").trim();
          i += 1;
        }
        group.push({ number, text, gloss });
      }
      if (group.length !== 3 || group.some((q, index) => q.number !== index + 1)) {
        fail("expected exactly 3 numbered questions (1., 2., 3.) in order");
      }
      group.forEach((q) => questions.push(plain(q.text)));

      const answerLabel = startsWithAny(blocks[i] ?? "", ANSWER_LABELS);
      if (!answerLabel) fail("questions must be immediately followed by an answer block");
      const answerBlock = blocks[i];
      i += 1;

      const items = group
        .map((q) => {
          const gloss = q.gloss ? `<p>${renderInline(q.gloss, inlineOptions)}</p>` : "";
          return `<li><span class="learner-question" lang="da">${renderInline(q.text, inlineOptions)}</span>${gloss}</li>`;
        })
        .join("");

      out.push(
        `<section class="learner-check" aria-label="${escapeHtml(config.summary)}">` +
          `<ol class="learner-questions">${items}</ol>` +
          `<details class="learner-answers"><summary>${escapeHtml(config.summary)}</summary>` +
          `<p class="learner-local-answer">${renderInline(answerBlock, inlineOptions)}</p>` +
          `<p class="learner-original-label">${escapeHtml(config.originalLabel)}</p>` +
          `<p class="learner-original-answer" lang="da">${renderInline(config.originalAnswer, inlineOptions)}</p>` +
          `</details></section>`
      );
      continue;
    }

    const ctaLabel = startsWithAny(block, CTA_LABELS);
    if (ctaLabel) {
      ctaCount += 1;
      const links = [...block.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
      if (links.length !== 1) fail("game call-to-action must contain exactly one markdown link");
      const [linkMarkdown, linkText, url] = links[0];
      if (url !== config.gameUrl) fail(`game link ${url} does not match config.gameUrl`);
      const before = block.slice(0, links[0].index);
      const after = block.slice(links[0].index + linkMarkdown.length);
      out.push(
        `<div class="learner-cta"><p>${renderInline(before, inlineOptions)}` +
          `<a href="${escapeHtml(config.gameHref)}" data-blog-locale="${escapeHtml(config.lang)}">${escapeHtml(linkText)}</a>` +
          `${renderInline(after, inlineOptions)}</p></div>`
      );
      i += 1;
      continue;
    }

    const danish = DANISH_BLOCK_PREFIXES.some((prefix) => block.startsWith(prefix));
    out.push(`<p${danish ? ' lang="da"' : ''}>${renderInline(block, inlineOptions)}</p>`);
    i += 1;
  }

  assertSame(questions, config.questions.map(plain), "questions");
  assertSame(examples, config.examples.map(plain), "examples");
  if (ctaCount !== 1) fail(`expected exactly one game call-to-action block, found ${ctaCount}`);

  return out.join("\n");
}
