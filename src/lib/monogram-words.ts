// =============================================================================
// monogram-words - the words around "Who is it for?" and the letter rule
// =============================================================================
// Every word here is a box in the Studio (Pages on my website > Monogram
// preview > the "Who is it for?" tab, document `atelierSettings`). The ones
// below are what shows while a box is empty, so the site never has a hole in it
// and a new box never needs a seed run first. Keep the two in step: the Studio
// descriptions quote these words, and scripts/seed-monogram-words.mjs writes
// them from here.
//
// The rule itself (which letter goes where) is code: src/lib/monogram-order.ts.
// =============================================================================
import { plain } from './nav-href.ts';
import { firstLetter, tidyName, type MonogramNames } from './monogram-order.ts';

export const MONOGRAM_WORDS = {
  whoLabel: 'Who is it for?',
  whoOne: 'One person',
  whoCouple: 'A couple',
  whoLetters: 'Just letters',
  firstNameLabel: 'First name',
  middleNameLabel: 'Middle name',
  lastNameLabel: 'Last name',
  otherNameLabel: 'Other first name',
  sharedNameLabel: 'Last name they share',
  oneHint: 'No middle name? Leave it empty.',
  coupleHint: 'By tradition her name goes first, but either order is fine.',
  swapLabel: 'Swap first names',
  readingLetter: '{letter} for {name}',
  readingMiddle: '{letter} for {name} in the middle',
  namesLine: 'For {names}',
  namesAnd: 'and',
  orderRule:
    'If the middle letter is large, it is the last name: M S A for Mary Ann Stone, E W D for Emily and Daniel Walker.',
  exampleOne: 'Mary, Ann, Stone',
  exampleCouple: 'Emily, Daniel, Walker',
} as const;

/**
 * The same for "Which letter goes where" on the lettering guide. That page's
 * words live with the page (document `fontGuidePage`), as on every other page;
 * the sample names and the lines that read them out are the ones above.
 */
export const LETTER_ORDER_WORDS = {
  orderEyebrow: 'Letter order',
  orderHeadline: 'Which letter goes where in a monogram',
  orderIntro:
    'It depends on who the monogram is for, and on whether the middle letter is larger than the other two.',
  orderOneBigTitle: 'One person, large middle letter',
  orderOneBigText: 'First name, last name, middle name. The large letter is the last name.',
  orderOneEvenTitle: 'One person, letters all one size',
  orderOneEvenText: 'First name, middle name, last name, the way you say it.',
  orderCoupleTitle: 'A couple',
  orderCoupleText:
    'One first name, the last name they share, then the other first name, in every style. By tradition hers goes first, but either order is fine.',
  orderSingleNote: 'Only one letter? Use the last name.',
  orderLinkLabel: 'Type the names and see them stitched',
} as const;

export type MonogramWordKey = keyof typeof MONOGRAM_WORDS;
export type MonogramWords = Record<MonogramWordKey, string>;

/** What a line must hold to work. Without it the line falls back to ours. */
export const MONOGRAM_TOKENS: Partial<Record<MonogramWordKey, readonly string[]>> = {
  readingLetter: ['{letter}', '{name}'],
  readingMiddle: ['{letter}', '{name}'],
  namesLine: ['{names}'],
};

/**
 * Her words where she has written some, ours where the box is empty. A value is
 * passed on exactly as it came (in the Studio's canvas it carries the hidden
 * click-to-edit marker on its end), only the check for "empty" looks past it.
 */
export function monogramWords(
  settings: Partial<Record<MonogramWordKey, string | null>> | null | undefined,
): MonogramWords {
  const out: MonogramWords = { ...MONOGRAM_WORDS };
  for (const key of Object.keys(MONOGRAM_WORDS) as MonogramWordKey[]) {
    const hers = settings?.[key];
    const words = plain(hers);
    if (!hers || !words) continue;
    if ((MONOGRAM_TOKENS[key] ?? []).some((token) => !words.includes(token))) continue;
    out[key] = hers;
  }
  return out;
}

/** "Mary, Ann, Stone" as three names, or null unless there are exactly three. */
export function threeNames(value: string): [string, string, string] | null {
  const names = plain(value).split(',').map(tidyName);
  return names.length === 3 && names.every((n) => firstLetter(n))
    ? (names as [string, string, string])
    : null;
}

/** The made-up people the empty boxes, the sample and the lettering guide show. */
export function exampleNames(words: Pick<MonogramWords, 'exampleOne' | 'exampleCouple'>): {
  one: MonogramNames;
  couple: MonogramNames;
} {
  const [first, middle, last] =
    threeNames(words.exampleOne) ?? threeNames(MONOGRAM_WORDS.exampleOne)!;
  const [hers, other, shared] =
    threeNames(words.exampleCouple) ?? threeNames(MONOGRAM_WORDS.exampleCouple)!;
  return {
    one: { first, middle, last },
    couple: { first: hers, partner: other, last: shared },
  };
}
