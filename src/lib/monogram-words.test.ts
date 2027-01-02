// The words around "Who is it for?": hers when she has written some, ours when
// the box is empty, and never a broken line because a blank went missing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  LETTER_ORDER_WORDS,
  MONOGRAM_TOKENS,
  MONOGRAM_WORDS,
  exampleNames,
  monogramWords,
  threeNames,
} from './monogram-words.ts';
import { fullNames, lettersOf, placeLetters, readingLine } from './monogram-order.ts';
import { NON_STEGA_FIELDS } from './preview-stega-filter.ts';

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

test('an empty Studio gives our words, every one of them', () => {
  for (const settings of [null, undefined, {}, { whoLabel: '', swapLabel: null, oneHint: '  ' }]) {
    assert.deepEqual(monogramWords(settings), MONOGRAM_WORDS);
  }
});

test('her words are used as she wrote them', () => {
  const words = monogramWords({ whoOne: 'For one', readingLetter: '{name} gives the {letter}' });
  assert.equal(words.whoOne, 'For one');
  assert.equal(words.readingLetter, '{name} gives the {letter}');
  assert.equal(words.whoCouple, MONOGRAM_WORDS.whoCouple);
});

test('a line that lost a blank falls back, so a letter or a name never goes missing', () => {
  const words = monogramWords({
    readingLetter: 'for {name}',
    readingMiddle: '{letter} in the middle',
    namesLine: 'For them',
  });
  assert.equal(words.readingLetter, MONOGRAM_WORDS.readingLetter);
  assert.equal(words.readingMiddle, MONOGRAM_WORDS.readingMiddle);
  assert.equal(words.namesLine, MONOGRAM_WORDS.namesLine);
});

test('our own lines hold the blanks they need', () => {
  for (const [key, tokens] of Object.entries(MONOGRAM_TOKENS)) {
    for (const token of tokens) {
      assert.ok(MONOGRAM_WORDS[key as keyof typeof MONOGRAM_WORDS].includes(token), key);
    }
  }
});

test('the click-to-edit marker on a label survives, and does not count as words', () => {
  const marker = '\u200B\u200B\u200B\u200B\u200C\uFEFF';
  assert.equal(monogramWords({ whoOne: `One${marker}` }).whoOne, `One${marker}`);
  assert.equal(monogramWords({ whoOne: marker }).whoOne, MONOGRAM_WORDS.whoOne);
});

test('words the browser cuts up or fills in never carry that marker', () => {
  for (const name of [
    'readingLetter',
    'readingMiddle',
    'namesLine',
    'namesAnd',
    'exampleOne',
    'exampleCouple',
  ]) {
    assert.ok(NON_STEGA_FIELDS.has(name), name);
  }
});

test('the example names are three names, and a slip gives ours back', () => {
  assert.deepEqual(threeNames('Mary, Ann , Stone'), ['Mary', 'Ann', 'Stone']);
  for (const slip of [
    '',
    'Mary Ann Stone',
    'Mary, Stone',
    'Mary, , Stone',
    'A, B, C, D',
    '1, 2, 3',
  ]) {
    assert.equal(threeNames(slip), null, slip);
  }
  const ours = exampleNames(MONOGRAM_WORDS);
  assert.deepEqual(exampleNames({ exampleOne: 'Mary Stone', exampleCouple: '' }), ours);
  assert.deepEqual(ours.one, { first: 'Mary', middle: 'Ann', last: 'Stone' });
  assert.deepEqual(ours.couple, { first: 'Emily', partner: 'Daniel', last: 'Walker' });
});

test('the one-line rule says what the code does', () => {
  const { one, couple } = exampleNames(MONOGRAM_WORDS);
  const spaced = (who: 'one' | 'couple', names: typeof one) =>
    Array.from(lettersOf(placeLetters(who, names, 'classic'))).join(' ');
  const and = MONOGRAM_WORDS.namesAnd;
  assert.ok(
    MONOGRAM_WORDS.orderRule.includes(`${spaced('one', one)} for ${fullNames('one', one, and)}`),
  );
  assert.ok(
    MONOGRAM_WORDS.orderRule.includes(
      `${spaced('couple', couple)} for ${fullNames('couple', couple, and)}`,
    ),
  );
  assert.equal(
    readingLine(placeLetters('couple', couple, 'circle'), MONOGRAM_WORDS),
    'E for Emily, W for Walker in the middle, D for Daniel.',
  );
});

test('every word has a box in the Studio, and the site asks for it', () => {
  const queries = read('./queries.ts');
  const check = (words: object, schema: string) => {
    for (const name of Object.keys(words)) {
      assert.match(schema, new RegExp(`name: '${name}',`), `${name} has no box`);
      assert.match(queries, new RegExp(`\\n      ${name},?\\n`), `${name} is not in the query`);
    }
  };
  check(MONOGRAM_WORDS, read('../sanity/schemaTypes/atelierSettings.ts'));
  check(LETTER_ORDER_WORDS, read('../sanity/schemaTypes/fontGuidePage.ts'));
});

test('plain words: nothing tells anybody their choice is wrong', () => {
  for (const line of Object.values({ ...MONOGRAM_WORDS, ...LETTER_ORDER_WORDS })) {
    assert.doesNotMatch(line, /\b(wrong|incorrect|must|should|never|mistake|error)\b/i, line);
    assert.doesNotMatch(line, /\u2014/, line);
  }
});
