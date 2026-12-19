import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { test, expect } from './fixtures';

// =============================================================================
// Her lists as pictures: a click on a tile opens its document
// =============================================================================
// On 2026-12-19 the layer that makes a whole tile clickable sat on the span round the link, not on
// the link, and took every click: photos, font samples and thread swatches could not be opened with
// a mouse. This draws the three real lists (src/sanity/worktable/views.tsx) with the real
// worktable.css and clicks them. The signed-in Studio needs a Sanity login, so the link is drawn
// here as the shared table draws it: a span with the class, the link inside
// (src/sanity/interface/collections/CollectionPane.tsx, renderLink).
// =============================================================================

const LISTS = [
  { view: 'HoopWall', tile: '.wt-wall__item', picture: '.wt-hoop', name: '.wt-wall__name' },
  { view: 'FontSamples', tile: '.wt-sample', picture: '.wt-sample__pic', name: '.wt-sample__name' },
  { view: 'ThreadCard', tile: '.wt-thread', picture: '.wt-thread__chip', name: '.wt-thread__name' },
] as const;

const entry = `
import { createElement as h } from 'react';
import { createRoot } from 'react-dom/client';
import * as views from './src/sanity/worktable/views';
const rows = ['one', 'two', 'three'].map((id) => ({
  id, title: 'Tile ' + id, state: id === 'two' ? 'draft' : 'live', extra: 'Hats', marks: { square: id === 'two' },
}));
window.draw = (view) => createRoot(document.getElementById('root')).render(
  h(views[view], {
    rows,
    renderLink: (row, children, className) =>
      h('span', { className }, h('a', { href: '#open-' + row.id }, children)),
  }),
);`;

let script = '';
const css = readFileSync('src/sanity/worktable/worktable.css', 'utf8');

test.beforeAll(async () => {
  const out = await build({
    stdin: { contents: entry, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true,
    write: false,
    format: 'iife',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'silent',
  });
  script = out.outputFiles[0].text;
});

for (const width of [1280, 375]) {
  for (const { view, tile, picture, name } of LISTS) {
    test(`${view} at ${width}px: every part of a tile opens its document`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.setContent(`<!doctype html><style>${css}</style><div id="root"></div>`);
      await page.addScriptTag({ content: script });
      await page.evaluate((v) => (window as unknown as { draw(v: string): void }).draw(v), view);
      const second = page.locator(tile).nth(1);
      await expect(second).toBeVisible();

      // The middle of the tile, its picture and its words. A real mouse, so whatever lies on top
      // of the link takes the click, as it did for her.
      for (const part of [second, second.locator(picture), second.locator(name)]) {
        await page.evaluate(() => history.replaceState(null, '', '#'));
        const box = (await part.boundingBox())!;
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        expect(await page.evaluate(() => location.hash)).toBe('#open-two');
      }
    });
  }
}
