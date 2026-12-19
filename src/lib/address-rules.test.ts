// Safe to edit by hand
// No address an editor types, and no line in public/_redirects, can stop the site
// from deploying. Nothing in this repo writes redirects from Sanity: public/_redirects
// is kept by hand (docs/08), so the file itself is checked here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { isCleanAddress, liveAddress, newAddress } from '../sanity/schemaTypes/_address.ts';

const SCHEMAS = new URL('../sanity/schemaTypes/', import.meta.url);

/** Cloudflare's own rule: "from to" or "from to status", split on spaces. */
const badRedirectLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .filter((line) => {
      const [from, to, status, ...rest] = line.split(/\s+/);
      return (
        rest.length > 0 ||
        !from?.startsWith('/') ||
        !/^(\/|https:\/\/)/.test(to ?? '') ||
        (status !== undefined && !/^(200|30[12378])$/.test(status))
      );
    });

test('every line of public/_redirects is one Cloudflare accepts', () => {
  const text = fs.readFileSync(new URL('../../public/_redirects', import.meta.url), 'utf8');
  assert.deepEqual(badRedirectLines(text), []);
  assert.equal(badRedirectLines('/post/Christmas Eve 2026 /post/christmas-eve 301').length, 1);
});

test('nothing else in the build adds redirects, so the file above is the whole list', () => {
  const config = fs.readFileSync(new URL('../../astro.config.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(config, /^\s*redirects\s*[:,]/m);
});

test('an address is small letters, numbers and dashes', () => {
  for (const ok of ['shirts', 'tea-towels-2', undefined, '']) assert.ok(isCleanAddress(ok));
  for (const bad of ['Christmas Eve 2026', 'Shirts', 'a_b', 'a--b', '-a', 'a/b', 'a ']) {
    assert.equal(isCleanAddress(bad), false, bad);
  }
});

test('a new bad address stops Publish; one already live only gets a note', async () => {
  const context = (live: string | null) => ({
    document: { _id: 'drafts.x' },
    getClient: () => ({ fetch: async <T>() => live as T }),
  });
  const slug = { current: 'Tea Towels' };
  assert.equal(typeof (await newAddress(slug, context(null))), 'string');
  assert.equal(await liveAddress(slug, context(null)), true);
  assert.equal(await newAddress(slug, context('Tea Towels')), true);
  assert.equal(typeof (await liveAddress(slug, context('Tea Towels'))), 'string');
  assert.equal(typeof (await newAddress(slug, context('towels'))), 'string');
});

test('every web address box in the Studio uses the rule', () => {
  for (const file of fs.readdirSync(SCHEMAS).filter((f) => f.endsWith('.ts'))) {
    if (file.startsWith('_') || file === 'page.ts') continue; // its own rule, which also blocks
    const text = fs.readFileSync(new URL(file, SCHEMAS), 'utf8');
    const boxes = text.match(/type: 'slug'/g)?.length ?? 0;
    const rules = text.match(/custom\(newAddress\)/g)?.length ?? 0;
    const notes = text.match(/custom\(liveAddress\)\.warning\(\)/g)?.length ?? 0;
    assert.deepEqual([rules, notes], [boxes, boxes], file);
  }
});
