// =============================================================================
// Mary Ann's guides: the checks that are this site's own
// =============================================================================
// The shared checks are studio-guides.test.ts (links, headings, sections) and
// guide-wording.test.ts (every button name exists). These are the rest: where a "Take me
// there" goes, her house words, the guides this site promises, and the contact line.
// =============================================================================
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { guides, GUIDES_FOR_TYPE, GUIDE_FOR_FIELD } from '../sanity/guides/content.ts';
import { blocksOf, guideTexts } from './guide-wiki.ts';
import { findGuide } from './studio-look.ts';
import { DESK } from '../sanity/studioTargets.ts';
import { JARGON } from '../../scripts/audit-studio.mjs';

const read = (relative: string) =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');
const STRUCTURE = read('../sanity/structure.ts');
const CONFIG = read('../../sanity.config.ts');
const TEMPLATES = read('../sanity/templates.ts');
const SCHEMA_DIR = fileURLToPath(new URL('../sanity/schemaTypes/', import.meta.url));
const SCHEMAS = readdirSync(SCHEMA_DIR)
  .filter((f) => f.endsWith('.ts'))
  .map((f) => readFileSync(SCHEMA_DIR + f, 'utf8'));
const schemaOf = (type: string) =>
  SCHEMAS.find((src) => new RegExp(`defineType\\(\\{\\s*name:\\s*'${type}'`).test(src));

const TOOLS = new Set([
  ...['structure', 'presentation', 'media', 'home', 'site-guide'],
  ...['checkup', 'messages', 'quick-update'],
  ...[...CONFIG.matchAll(/name: '([a-z-]+)',\s*\n?\s*title:/g)].map((m) => m[1]),
]);

test('every "Take me there" goes to a real pane, page, box, template or tool', () => {
  assert.ok(TOOLS.has('qr-codes') && TOOLS.has('brand-kit'), 'her own two tools were found');
  const panes = new Set<string>(Object.values(DESK));
  for (const g of guides) {
    for (const b of blocksOf(g)) {
      if (b.kind !== 'path') continue;
      const to = b.link;
      const where = `${g.slug} "${b.items.join(' > ')}"`;
      assert.ok(to, `${where} goes nowhere`);
      if ('url' in to) assert.match(to.url, /^https:\/\//, `${where}: outside links must be https`);
      else if ('pane' in to) {
        for (const part of to.pane.split(';'))
          assert.ok(panes.has(part), `${where}: no desk pane "${part}"`);
      } else if ('tool' in to) assert.ok(TOOLS.has(to.tool), `${where}: no tool "${to.tool}"`);
      else if ('create' in to) {
        assert.ok(schemaOf(to.create), `${where}: no type "${to.create}"`);
        if (to.template)
          assert.ok(
            TEMPLATES.includes(`id: '${to.template}'`),
            `${where}: no template "${to.template}"`,
          );
      } else if ('doc' in to) {
        const src = schemaOf(to.type ?? to.doc);
        assert.ok(src, `${where}: no type "${to.type ?? to.doc}"`);
        assert.ok(
          STRUCTURE.includes(`'${to.doc}'`),
          `${where}: the desk does not open "${to.doc}"`,
        );
        if (to.field)
          assert.ok(src.includes(`name: '${to.field}'`), `${where}: no box "${to.field}"`);
      }
    }
  }
});

test('no guide uses a developer word, says "draft", or promises an instant publish', () => {
  for (const g of guides) {
    for (const text of [g.title, g.lead, ...guideTexts(g)]) {
      // A name in `backticks` is what the Studio shows, checked by guide-wording.test.ts.
      const prose = text.replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']');
      for (const j of JARGON) assert.ok(!j.re.test(prose), `${g.slug}: ${j.why} in "${text}"`);
      assert.doesNotMatch(prose, /\bdrafts?\b/i, `${g.slug} says "draft": "${text}"`);
      assert.doesNotMatch(prose, /few seconds|instantly/i, `${g.slug} promises an instant publish`);
    }
  }
});

test('every guide has steps, a list, or a clear body, and the day it was checked', () => {
  for (const g of guides) {
    const items = blocksOf(g).reduce(
      (n, b) =>
        n +
        (b.kind === 'steps' || b.kind === 'bullets' || b.kind === 'checklist'
          ? b.items.length
          : b.kind === 'table'
            ? b.rows.length
            : 0),
      0,
    );
    assert.ok(items >= 2, `${g.slug} has little to follow`);
    assert.ok(g.checked, `${g.slug} has no checked date`);
  }
});

// The addresses the Studio, its messages and old links use. A guide may be renamed or joined to
// another, but then its old address goes in `was`.
test('every guide address there has ever been still opens a guide', () => {
  for (const slug of [
    ...['start-here', 'undo-a-change', 'find-your-way', 'find-anything', 'my-week', 'my-year'],
    ...['quick-update', 'quote-requests', 'edit-on-the-page', 'business-details', 'change-a-price'],
    ...['page-words-form', 'questions', 'monogram-preview', 'what-each-page-is', 'google-preview'],
    ...['share-before-publish', 'add-a-photo', 'photo-from-phone', 'photo-description'],
    ...['photo-focus', 'round-hoop', 'reorder-photos', 'my-photo-library', 'clearance-add'],
    ...['clearance-sold', 'stripe-link', 'add-a-font', 'add-a-thread', 'add-a-category', 'notice'],
    ...['order-deadline', 'away-notice', 'season-page', 'nothing-happened', 'made-a-mistake'],
    ...['cant-find', 'red-message', 'deleted-something', 'before-asking', 'get-found-start'],
    ...['get-found-60-day-plan', 'is-it-working', 'google-business-profile', 'apple-maps'],
    ...['bing-places', 'tell-google-site-exists', 'facebook-page', 'instagram-account'],
    ...['pinterest-account', 'make-profiles-match', 'local-free-places', 'staying-safe'],
    ...['reviews-and-word-of-mouth', 'simple-online-ads', 'photos-that-sell', 'qr-codes'],
    ...['brand-kit-anywhere'],
  ])
    assert.ok(findGuide(guides, slug), `nothing opens "${slug}" any more`);
});

test('"Help for this page" and "How to" name real guides and real boxes', () => {
  assert.ok(GUIDES_FOR_TYPE['*']?.length, 'a fallback list for every other page');
  for (const [type, list] of Object.entries(GUIDES_FOR_TYPE)) {
    if (type !== '*') assert.ok(schemaOf(type), `no type "${type}"`);
    for (const slug of list) assert.ok(findGuide(guides, slug), `${type}: no guide "${slug}"`);
  }
  for (const field of Object.keys(GUIDE_FOR_FIELD.fields ?? {}))
    assert.ok(
      SCHEMAS.some((s) => s.includes(`name: '${field}'`)),
      `no box named "${field}"`,
    );
});
