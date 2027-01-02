// =============================================================================
// monogram-order - which letter goes where in a monogram (2027-01-02)
// =============================================================================
// A gift buyer typed the right letters in the wrong order (E D W for Emily and
// Daniel Walker) and the live preview drew a big D and called it the traditional
// monogram. So people type NAMES now, and this file puts the letters in order.
// The studio on Home, the quote form, the thread chart and the lettering guide
// all read it, so no two places can give a different answer.
//
//                 big middle letter             letters all one size
//                 (Classic Trio, Circle)        (Script, Block)
//   one person    first, LAST, middle           first, middle, last
//   a couple      first name, LAST, first name  the same
//   one letter    the last name                 the last name
//
// A couple is ordered as it was typed: tradition puts her first name first, some
// couples put his, and nothing here ever calls either one wrong.
//
// Pure on purpose: no DOM, no Sanity, and the words come in from outside
// (src/lib/monogram-words.ts). Tested by monogram-order.test.ts.
// =============================================================================

/** Who the monogram is for. `letters` is the plain letters box: no names, no order. */
export type MonogramFor = 'one' | 'couple' | 'letters';

/** What somebody typed. `partner` is the other first name of a couple. */
export interface MonogramNames {
  first?: string | null;
  middle?: string | null;
  last?: string | null;
  partner?: string | null;
}

export interface PlacedLetter {
  /** One capital letter. */
  letter: string;
  /** Which name it came from. */
  part: 'first' | 'middle' | 'last' | 'partner';
  /** The name it stands for, tidied. */
  name: string;
  /** True when this is the last name sitting between two first names or initials. */
  middle: boolean;
}

/** Classic Trio and Circle draw the middle one of three letters larger. */
export function hasBigMiddle(style: string): boolean {
  return style === 'classic' || style === 'circle';
}

/** Longest name the boxes take. Generous: only the first letter is stitched. */
export const NAME_MAX = 40;

/** One line, single spaces, no control characters, a sensible length. */
export function tidyName(value: string | null | undefined): string {
  return Array.from(
    String(value ?? '')
      .normalize('NFC')
      .replace(/[\p{Cc}\p{Zl}\p{Zp}\s]+/gu, ' ')
      .trim(),
  )
    .slice(0, NAME_MAX)
    .join('')
    .trim();
}

/**
 * The letter a name gives to a monogram: its first real letter, as a capital.
 * Accents stay (Émile is É). Hyphens, apostrophes and spaces in front are passed
 * over, and so are the letter-like marks some names open with, such as the okina
 * in ʻIolani, which is why this asks for more than \p{L}.
 */
export function firstLetter(name: string | null | undefined): string {
  for (const char of tidyName(name)) {
    if (/[\p{Lu}\p{Ll}\p{Lt}\p{Lo}]/u.test(char)) {
      // a few letters grow when they are capitalised (ß is SS): keep one
      return Array.from(char.toLocaleUpperCase())[0];
    }
  }
  return '';
}

/**
 * The letters of a monogram, in the order they are stitched. Names that are
 * missing are left out and the rest close up, so this works after every key.
 */
export function placeLetters(
  who: 'one' | 'couple',
  names: MonogramNames,
  style: string,
): PlacedLetter[] {
  const take = (part: PlacedLetter['part']) => {
    const letter = firstLetter(names[part]);
    return letter ? { letter, part, name: tidyName(names[part]) } : null;
  };
  const first = take('first');
  const last = take('last');
  const other = take(who === 'couple' ? 'partner' : 'middle');

  let order;
  if (style === 'single') order = [last ?? first ?? other];
  else if (who === 'couple' || hasBigMiddle(style)) order = [first, last, other];
  else order = [first, other, last];

  const placed = order.filter((p) => p !== null);
  return placed.map((p, i) => ({
    ...p,
    middle: p.part === 'last' && placed.length === 3 && i === 1,
  }));
}

/** The same letters as one short word, which is what the engine and `?initials=` take. */
export function lettersOf(placed: PlacedLetter[]): string {
  return placed.map((p) => p.letter).join('');
}

/** A piece of a sentence. `mark` is set on the letters, so the page can make them stand out. */
export interface ReadingPart {
  text: string;
  mark: boolean;
}

/** How to read one letter: "{letter} for {name}", and the same for the one in the middle. */
export interface ReadingWords {
  readingLetter: string;
  readingMiddle: string;
}

/**
 * "E for Emily, W for Walker in the middle, D for Daniel." in pieces: one list for
 * each letter, so the page can keep a letter and its name on one line. A name is
 * only ever put back as text, so a brace or a tag in a name is just a character.
 */
export function readingParts(placed: PlacedLetter[], words: ReadingWords): ReadingPart[][] {
  return placed.map((p, i) => {
    const one: ReadingPart[] = [];
    const template = p.middle ? words.readingMiddle : words.readingLetter;
    for (const piece of template.split(/(\{letter\}|\{name\})/)) {
      if (piece === '{letter}') one.push({ text: p.letter, mark: true });
      else if (piece === '{name}') one.push({ text: p.name, mark: false });
      else if (piece) one.push({ text: piece, mark: false });
    }
    one.push({ text: i < placed.length - 1 ? ',' : '.', mark: false });
    return one;
  });
}

/** The same sentence as plain text. */
export function readingLine(placed: PlacedLetter[], words: ReadingWords): string {
  return readingParts(placed, words)
    .map((one) => one.map((p) => p.text).join(''))
    .join(' ');
}

/** "Emily and Daniel Walker", or "Mary Ann Stone". Empty when nothing was typed. */
export function fullNames(who: 'one' | 'couple', names: MonogramNames, and: string): string {
  const [first, middle, last, partner] = [names.first, names.middle, names.last, names.partner].map(
    tidyName,
  );
  if (who === 'one') return [first, middle, last].filter(Boolean).join(' ');
  const both = [first, partner].filter(Boolean).join(` ${and} `);
  return [both, last].filter(Boolean).join(' ');
}

// -----------------------------------------------------------------------------
// From the studio to the quote form
// -----------------------------------------------------------------------------
// Names never go into the address: `?initials=` carries letters and nothing else.
// When somebody asks for a quote, the line "For Emily and Daniel Walker" waits in
// sessionStorage (this tab, this visit) and the quote form takes it out as it
// reads it.

export const NAMES_KEY = 'mas-monogram-names-v1';

/** The little of Storage this needs, so the tests can hand in a plain object. */
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** This tab's storage, or null where the browser does not allow it (asking can throw). */
export function tabStore(): Store | null {
  try {
    return globalThis.sessionStorage ?? null;
  } catch {
    return null;
  }
}

/** Keep the line for the quote form, tied to the letters it belongs to. */
export function leaveNames(store: Store | null, letters: string, line: string): void {
  if (!store) return;
  try {
    if (letters && line) store.setItem(NAMES_KEY, JSON.stringify({ letters, line }));
    else store.removeItem(NAMES_KEY);
  } catch {
    // storage is full or switched off: the letters still go, only the names stay behind
  }
}

/**
 * Take the line out, once. It is always removed, and only handed back when the
 * letters on the quote form are the letters it was left with.
 */
export function takeNames(store: Store | null, letters: string): string {
  if (!store) return '';
  try {
    const raw = store.getItem(NAMES_KEY);
    if (raw === null) return '';
    store.removeItem(NAMES_KEY);
    const left = JSON.parse(raw) as { letters?: unknown; line?: unknown } | null;
    if (!letters || left?.letters !== letters || typeof left.line !== 'string') return '';
    return left.line.replace(/\s+/g, ' ').trim().slice(0, 160);
  } catch {
    return '';
  }
}
