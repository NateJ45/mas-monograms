// scripts/seed-quote-form-words.mjs
//
// Copies the quote form's older wording into the boxes the redesigned form reads (2027-01-01 code
// queue). Fill-empty only (setIfMissing), on the published document and its draft, so nothing
// Mary Ann has typed is overwritten and a second run changes nothing. Dry run by default:
//
//   node scripts/seed-quote-form-words.mjs            # dry run, prints every write
//   NCS_PRODUCTION_WRITE=yes node scripts/seed-quote-form-words.mjs --apply
//
// Not copied on purpose: the old photo help (named PDF and 10 MB, which the form refuses) and the
// old "Anything else?" label (the heading above that box already says it).

import { client, apply, done } from './lib/sanity-lib.mjs';

const TWINS = {
  personalizationLabel: 'monogramDetailsLabel',
  personalizationPlaceholder: 'monogramDetailsPlaceholder',
  personalizationHelp: 'monogramDetailsHelp',
  threadColorLabel: 'colorPreferenceLabel',
  threadColorPlaceholder: 'colorPreferencePlaceholder',
  threadColorHelp: 'colorPreferenceHelp',
  notesPlaceholder: 'specialInstructionsPlaceholder',
};

let changes = 0;
for (const id of ['requestAQuotePage', 'drafts.requestAQuotePage']) {
  const doc = await client.getDocument(id);
  if (!doc) continue;
  const missing = Object.fromEntries(
    Object.entries(TWINS)
      .filter(([field, old]) => doc[field] == null && doc[old])
      .map(([field, old]) => [field, doc[old]]),
  );
  const names = Object.keys(missing);
  if (!names.length) continue;
  changes += 1;
  await apply(`${id}: set ${names.join(', ')}`, () =>
    client.patch(id).setIfMissing(missing).commit(),
  );
}
done(changes);
