// scripts/seed-monogram-words.mjs
//
// Puts the site's own words for "Who is it for?" (Monogram preview) and "Which letter goes where"
// (Font and Lettering Guide page) into their boxes, so Mary Ann sees them and can change them
// (2027-01-02). Fill-empty only (setIfMissing), on the published document and its draft, so nothing
// she has typed is overwritten and a second run changes nothing. Dry run by default:
//
//   node scripts/seed-monogram-words.mjs              # dry run, prints every write
//   NCS_PRODUCTION_WRITE=yes node scripts/seed-monogram-words.mjs --apply
//
// It also replaces three sentences we wrote ourselves on 2026-10-04 that the letter order made out of
// date, and only while each is still word for word the old one (OURS_BEFORE). Run it AFTER the
// release that knows these boxes is live.

import { client, apply, done } from './lib/sanity-lib.mjs';
import { LETTER_ORDER_WORDS, MONOGRAM_WORDS } from '../src/lib/monogram-words.ts';

const OURS_BEFORE = {
  atelierSettings: [
    {
      path: 'subhead',
      from: 'Type your initials, choose a style, a thread and a cloth, and watch them sew themselves. When you love it, send it to me as a quote request.',
      to: 'Type the names or the letters, choose a style, a thread and a cloth, and watch them sew themselves. When you love it, send it to me as a quote request.',
    },
    {
      style: 'classic',
      from: 'Three letters with the middle one larger. The traditional monogram.',
      to: 'Three letters, with the last name large in the middle. The traditional monogram.',
    },
  ],
  fontGuidePage: [
    {
      path: 'seoDescription',
      from: 'Browse available embroidery fonts and monogram styles, shown as real stitched samples. Find your lettering style, then request a free quote.',
      to: 'See which letter goes where in a monogram, for one person or a couple. Then browse embroidery fonts as real stitched samples and request a free quote.',
    },
  ],
};

let changes = 0;
for (const [base, words] of [
  ['atelierSettings', MONOGRAM_WORDS],
  ['fontGuidePage', LETTER_ORDER_WORDS],
]) {
  for (const id of [base, `drafts.${base}`]) {
    const doc = await client.getDocument(id);
    if (!doc) continue;
    const missing = Object.fromEntries(Object.entries(words).filter(([name]) => doc[name] == null));
    const updated = {};
    const lines = Object.keys(missing).map((name) => `set ${name}`);
    for (const { path, style, from, to } of OURS_BEFORE[base]) {
      const item = style && doc.styles?.find((s) => s.key === style);
      const at = item ? `styles[_key=="${item._key}"].blurb` : path;
      if (!at || (item ? item.blurb : doc[path]) !== from) continue;
      updated[at] = to;
      lines.push(`${at}\n      was: ${from}\n      now: ${to}`);
    }
    if (!lines.length) continue;
    changes += 1;
    // One write per document, and only on the version that was just read.
    await apply(`${id}:\n    ${lines.join('\n    ')}`, () =>
      client.patch(id).ifRevisionId(doc._rev).setIfMissing(missing).set(updated).commit(),
    );
  }
}
done(changes);
