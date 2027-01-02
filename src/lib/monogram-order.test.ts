// Which letter goes where. The two cases the whole change is about come first:
// Emily and Daniel Walker, and Mary Ann Stone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  NAMES_KEY,
  NAME_MAX,
  firstLetter,
  fullNames,
  hasBigMiddle,
  leaveNames,
  lettersOf,
  placeLetters,
  readingLine,
  readingParts,
  takeNames,
  tidyName,
  type MonogramNames,
} from './monogram-order.ts';

const WORDS = {
  readingLetter: '{letter} for {name}',
  readingMiddle: '{letter} for {name} in the middle',
};
const BIG = ['classic', 'circle'];
const EVEN = ['script', 'block'];

const walkers: MonogramNames = { first: 'Emily', partner: 'Daniel', last: 'Walker' };
const maryAnn: MonogramNames = { first: 'Mary', middle: 'Ann', last: 'Stone' };

const one = (names: MonogramNames, style: string) => lettersOf(placeLetters('one', names, style));
const couple = (names: MonogramNames, style: string) =>
  lettersOf(placeLetters('couple', names, style));

// ---- the rule -----------------------------------------------------------------

test('Emily, Daniel and Walker give E W D, with the last name in the middle', () => {
  for (const style of [...BIG, ...EVEN]) assert.equal(couple(walkers, style), 'EWD', style);
  const placed = placeLetters('couple', walkers, 'classic');
  assert.deepEqual(
    placed.map((p) => p.middle),
    [false, true, false],
  );
  // the engine draws the middle one of three larger in this style
  assert.equal(hasBigMiddle('classic'), true);
  assert.equal(placed[1].name, 'Walker');
});

test('Mary Ann Stone is M S A with a big middle letter and M A S when they are one size', () => {
  for (const style of BIG) assert.equal(one(maryAnn, style), 'MSA', style);
  for (const style of EVEN) assert.equal(one(maryAnn, style), 'MAS', style);
});

test('one letter is the last name', () => {
  assert.equal(one(maryAnn, 'single'), 'S');
  assert.equal(couple(walkers, 'single'), 'W');
});

test('a couple who put his name first get exactly that', () => {
  const swapped = { first: 'Daniel', partner: 'Emily', last: 'Walker' };
  assert.equal(couple(swapped, 'classic'), 'DWE');
  assert.equal(couple(swapped, 'block'), 'DWE');
});

test('only the two big-middle styles are treated as such', () => {
  assert.deepEqual(['classic', 'script', 'block', 'circle', 'single', ''].map(hasBigMiddle), [
    true,
    false,
    false,
    true,
    false,
    false,
  ]);
});

// ---- names that are missing ------------------------------------------------------

test('a missing name closes up, in every style, and nothing is called the middle', () => {
  const noMiddle = { first: 'Mary', middle: '', last: 'Stone' };
  for (const style of [...BIG, ...EVEN]) {
    assert.equal(one(noMiddle, style), 'MS', style);
    assert.ok(
      placeLetters('one', noMiddle, style).every((p) => !p.middle),
      style,
    );
  }
  assert.equal(couple({ first: 'Emily', partner: 'Daniel' }, 'classic'), 'ED');
  assert.equal(couple({ first: 'Emily', last: 'Walker' }, 'classic'), 'EW');
  assert.equal(couple({ partner: 'Daniel', last: 'Walker' }, 'classic'), 'WD');
});

test('one name on its own gives its letter, and no name at all gives nothing', () => {
  assert.equal(one({ first: 'Mary' }, 'classic'), 'M');
  assert.equal(one({ last: 'Stone' }, 'block'), 'S');
  // one letter, and no last name yet: use what there is
  assert.equal(one({ first: 'Mary' }, 'single'), 'M');
  assert.equal(couple({ partner: 'Daniel' }, 'single'), 'D');
  for (const style of [...BIG, ...EVEN, 'single']) {
    assert.equal(one({}, style), '');
    assert.equal(couple({ first: '  ', partner: null, last: undefined }, style), '');
  }
});

test('a name box that belongs to the other choice is ignored', () => {
  const both = { first: 'Emily', middle: 'Rose', partner: 'Daniel', last: 'Walker' };
  assert.equal(one(both, 'classic'), 'EWR');
  assert.equal(couple(both, 'classic'), 'EWD');
});

// ---- the first letter of a name ----------------------------------------------------

test('a name that starts with an accent keeps it', () => {
  assert.equal(firstLetter('Émile'), 'É');
  assert.equal(firstLetter('élodie'), 'É');
  assert.equal(firstLetter('e\u0301lodie'), 'É'); // the accent typed as its own key
  assert.equal(firstLetter('Åsa'), 'Å');
  assert.equal(firstLetter('öberg'), 'Ö');
  assert.equal(couple({ first: 'Zoë', partner: 'Élie', last: 'Núñez' }, 'classic'), 'ZNÉ');
});

test('a hyphen, an apostrophe or a space in front is passed over', () => {
  assert.equal(firstLetter('-Ann'), 'A');
  assert.equal(firstLetter("'Becca"), 'B');
  assert.equal(firstLetter('\u2019Becca'), 'B');
  assert.equal(firstLetter('   Ann'), 'A');
  assert.equal(firstLetter('(Liz)'), 'L');
  assert.equal(firstLetter('\u02BBIolani'), 'I'); // an okina is a letter to Unicode, not to a needle
});

test('a hyphen or an apostrophe inside a name does not split it', () => {
  assert.equal(firstLetter('Mary-Ann'), 'M');
  assert.equal(firstLetter('Smith-Jones'), 'S');
  assert.equal(firstLetter("O'Brien"), 'O');
  assert.equal(firstLetter('van Dyke'), 'V');
  assert.equal(one({ first: 'Mary-Ann', last: 'Smith-Jones' }, 'classic'), 'MS');
});

test('a small letter becomes a capital, and always just one', () => {
  assert.equal(firstLetter('emily'), 'E');
  assert.equal(firstLetter('ßeta'), 'S');
});

test('numbers, marks and empty boxes give no letter', () => {
  for (const junk of ['', '   ', '-', '123', '&', '!!', null, undefined]) {
    assert.equal(firstLetter(junk), '', String(junk));
  }
  assert.equal(firstLetter('3rd Ann'), 'R');
});

test('a name is tidied to one short line', () => {
  assert.equal(tidyName('  Mary   Ann \n'), 'Mary Ann');
  assert.equal(tidyName('Mary\u0000\u2028Ann'), 'Mary Ann');
  assert.equal(Array.from(tidyName('a'.repeat(500))).length, NAME_MAX);
});

// ---- how to read it ---------------------------------------------------------------

test('the reading line says which letter is whose', () => {
  assert.equal(
    readingLine(placeLetters('couple', walkers, 'classic'), WORDS),
    'E for Emily, W for Walker in the middle, D for Daniel.',
  );
  assert.equal(
    readingLine(placeLetters('one', maryAnn, 'classic'), WORDS),
    'M for Mary, S for Stone in the middle, A for Ann.',
  );
  assert.equal(
    readingLine(placeLetters('one', maryAnn, 'block'), WORDS),
    'M for Mary, A for Ann, S for Stone.',
  );
  assert.equal(readingLine(placeLetters('couple', walkers, 'single'), WORDS), 'W for Walker.');
  assert.equal(readingLine(placeLetters('one', {}, 'classic'), WORDS), '');
});

test('only the letters are marked, and a name can hold anything', () => {
  const pair = placeLetters('one', { first: '{letter} <b>', last: 'Stone' }, 'classic');
  const parts = readingParts(pair, WORDS).flat();
  assert.deepEqual(
    parts.filter((p) => p.mark).map((p) => p.text),
    ['L', 'S'],
  );
  assert.equal(readingLine(pair, WORDS), 'L for {letter} <b>, S for Stone.');
  // one list per letter, so the page never breaks a line between a letter and its name
  assert.equal(readingParts(pair, WORDS).length, 2);
});

test('her own words in the template are used as they are', () => {
  const line = readingLine(placeLetters('couple', walkers, 'classic'), {
    readingLetter: '{name} is the {letter}',
    readingMiddle: 'the big {letter} is {name}',
  });
  assert.equal(line, 'Emily is the E, the big W is Walker, Daniel is the D.');
});

test('the names read the way people say them', () => {
  assert.equal(fullNames('couple', walkers, 'and'), 'Emily and Daniel Walker');
  assert.equal(fullNames('couple', { first: 'Emily', last: 'Walker' }, 'and'), 'Emily Walker');
  assert.equal(fullNames('couple', { first: 'Emily', partner: 'Daniel' }, '&'), 'Emily & Daniel');
  assert.equal(fullNames('one', maryAnn, 'and'), 'Mary Ann Stone');
  assert.equal(fullNames('one', { first: 'Mary', last: 'Stone' }, 'and'), 'Mary Stone');
  assert.equal(fullNames('one', {}, 'and'), '');
});

// ---- carried to the quote form, once ------------------------------------------------

function shelf() {
  const held = new Map<string, string>();
  return {
    held,
    getItem: (k: string) => held.get(k) ?? null,
    setItem: (k: string, v: string) => void held.set(k, v),
    removeItem: (k: string) => void held.delete(k),
  };
}
const LINE = 'For Emily and Daniel Walker';

test('the names are handed over once and then gone', () => {
  const s = shelf();
  leaveNames(s, 'EWD', LINE);
  assert.equal(takeNames(s, 'EWD'), LINE);
  assert.equal(s.held.size, 0);
  assert.equal(takeNames(s, 'EWD'), '');
});

test('names that belong to other letters are dropped, not shown', () => {
  const s = shelf();
  leaveNames(s, 'EWD', LINE);
  assert.equal(takeNames(s, 'ABC'), '');
  assert.equal(s.held.size, 0);
  leaveNames(s, 'EWD', LINE);
  assert.equal(takeNames(s, ''), ''); // the form opened without any letters
  assert.equal(s.held.size, 0);
});

test('asking with plain letters clears names left from before', () => {
  const s = shelf();
  leaveNames(s, 'EWD', LINE);
  leaveNames(s, 'EWD', '');
  assert.equal(s.held.size, 0);
});

test('junk in the shelf, or no shelf at all, never breaks the form', () => {
  const s = shelf();
  for (const junk of ['', 'null', '{', '[]', '{"letters":"EWD"}', '{"letters":"EWD","line":5}']) {
    s.held.set(NAMES_KEY, junk);
    assert.equal(takeNames(s, 'EWD'), '', junk);
    assert.equal(s.held.size, 0, junk);
  }
  const shut = {
    getItem() {
      throw new Error('blocked');
    },
    setItem() {
      throw new Error('blocked');
    },
    removeItem() {
      throw new Error('blocked');
    },
  };
  assert.doesNotThrow(() => leaveNames(shut, 'EWD', LINE));
  assert.equal(takeNames(shut, 'EWD'), '');
});
