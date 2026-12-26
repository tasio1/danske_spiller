import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const fixture = JSON.parse(await readFile(new URL('../fixtures/approved-article-release.json', import.meta.url), 'utf8'));

export const legacySlugs = ['danish-inversion', 'og-fordi-derfor', 'ikke-in-subordinate-clauses', 'sin-or-hans', 'har-or-er-perfect'];

const expectedAnswers = [[1, 1, 1], [1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 0, 1]];
const localAnswerMarkers = ['**Svar:**', '**Answers:**', '**Відповіді:**', '**Odpowiedzi:**'];
const quizMarker = /\*\*(?:Quick check|Prøv selv|Перевірка|Szybkie sprawdzenie) \d+\.\*\*/;
const answerMarker = /\*\*(?:Answer|Svar|Відповідь|Odpowiedź):\*\*/;
const prefixes = {
  en: ['Correct.', 'Not quite.'],
  da: ['Rigtigt.', 'Ikke helt.'],
  uk: ['Правильно.', 'Не зовсім.'],
  pl: ['Dobrze.', 'Nie całkiem.'],
};

const collapse = (text) => text.replace(/\s+/g, ' ').trim();
const clean = (text) => collapse(text.replaceAll('*', ''));

function getRecord(lang, slug) {
  const key = legacySlugs.includes(slug)
    ? `legacy${lang[0].toUpperCase()}${lang.slice(1)}--${slug}`
    : `${lang}--${slug}`;
  const record = fixture[key];
  assert.ok(record, `Missing fixture record: ${key}`);
  return record;
}

function parseQuizzes(record) {
  return record.blocks.join('\n\n').split(quizMarker).slice(1).map((segment) => {
    const parts = segment.split(answerMarker);
    assert.ok(parts.length > 1, 'Quiz source has no answer marker');
    const options = [...parts[0].matchAll(/^[ \t]*\d+\.[ \t]+(.+)$/gm)].map((match) => clean(match[1]));
    assert.ok(options.length > 1, 'Quiz source has no numbered options');
    const feedback = clean(parts[1].trim().split(/\r?\n[ \t]*\r?\n/)[0]);
    return { options, feedback };
  });
}

const textOf = async (handle) => collapse(await handle.evaluate((el) => el.textContent));

const isVisible = (handle) => handle.evaluate((el) => {
  const style = getComputedStyle(el);
  return el.getClientRects().length > 0 && style.visibility !== 'hidden' && style.display !== 'none';
});

export async function assertLocalAnswer(page, lang, slug) {
  const expected = getRecord(lang, slug).blocks.flatMap((block) => {
    const marker = localAnswerMarkers.find((candidate) => block.includes(candidate));
    return marker ? [clean(block.slice(block.indexOf(marker)))] : [];
  });
  assert.ok(expected.length > 0, `${lang}/${slug}: no local answer in source`);

  const elements = await page.$$('.learner-local-answer');
  const actual = [];
  for (const element of elements) {
    assert.ok(await isVisible(element), `${lang}/${slug}: local answer is hidden`);
    actual.push(collapse(await element.evaluate((el) => el.innerText)));
  }
  assert.deepEqual(actual, expected, `${lang}/${slug}: local answer text`);
}

export async function inspectLegacy(page, lang, i, { wrong = false, js = true } = {}) {
  const slug = legacySlugs[i];
  const label = `${lang}/${slug}`;
  const record = getRecord(lang, slug);

  assert.equal(await page.evaluate(() => document.documentElement.lang), lang, `${label}: html lang`);
  assert.equal(await page.title(), record.seo, `${label}: title`);
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth),
    `${label}: horizontal overflow`,
  );

  const quizzes = await page.$$('.quiz');
  const sources = parseQuizzes(record);
  assert.equal(quizzes.length, 3, `${label}: quiz count`);
  assert.equal(sources.length, 3, `${label}: source quiz count`);

  for (const [q, quiz] of quizzes.entries()) {
    const at = `${label} quiz ${q + 1}`;
    const { options, feedback } = sources[q];
    const correct = expectedAnswers[i][q];
    assert.equal(await quiz.evaluate((el) => el.getAttribute('data-answer')), String(correct), `${at}: data-answer`);

    const buttons = await quiz.$$('button');
    assert.equal(buttons.length, options.length, `${at}: option count`);
    for (const [n, button] of buttons.entries()) {
      assert.equal(await textOf(button), options[n], `${at}: option ${n + 1} text`);
      assert.equal(await button.evaluate((el) => el.getAttribute('lang')), 'da', `${at}: option ${n + 1} lang`);
    }

    const why = await quiz.$('.why');
    assert.ok(why, `${at}: .why missing`);
    assert.equal(await textOf(why), feedback, `${at}: .why text`);
    const fallback = await quiz.$('details.nojs p');
    assert.ok(fallback, `${at}: no-JS feedback missing`);
    assert.equal(await textOf(fallback), feedback, `${at}: no-JS feedback text`);

    if (js) {
      const chosen = wrong ? (correct + 1) % buttons.length : correct;
      await buttons[chosen].click();

      for (const [n, button] of buttons.entries()) {
        const state = await button.evaluate((el) => ({
          disabled: el.disabled,
          right: el.classList.contains('is-right'),
          wrong: el.classList.contains('is-wrong'),
        }));
        assert.deepEqual(
          state,
          { disabled: true, right: n === correct, wrong: wrong && n === chosen },
          `${at}: option ${n + 1} state`,
        );
      }

      assert.ok(await isVisible(why), `${at}: .why hidden`);
      const live = await quiz.$('[aria-live]');
      assert.ok(live, `${at}: aria-live missing`);
      const prefix = prefixes[lang][wrong ? 1 : 0];
      assert.ok((await textOf(live)).startsWith(prefix), `${at}: aria-live must start with "${prefix}"`);
    } else {
      const summary = await quiz.$('details.nojs summary');
      assert.ok(summary, `${at}: summary missing`);
      await summary.focus();
      await page.keyboard.press('Enter');
      assert.ok(await quiz.$eval('details.nojs', (el) => el.open), `${at}: details not open`);
      assert.ok(await isVisible(fallback), `${at}: no-JS feedback hidden`);
    }
  }
}
