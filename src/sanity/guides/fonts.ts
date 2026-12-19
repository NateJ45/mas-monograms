// Safe to edit by hand
// Site Guide, section "Fonts, threads and categories". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Fonts, threads and categories';
const CHECKED = '2026-12-19';

export const fontGuides: Guide[] = [
  {
    slug: 'add-a-font',
    category: SECTION,
    title: 'Add an embroidery font',
    icon: 'text',
    lead: 'Each font on your Font and Lettering Guide page has a photo of it stitched, so customers see the real thing.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    ready: ['A clear photo of the font stitched on fabric.'],
    body: [
      { kind: 'path', items: ['New', 'Embroidery font'], link: { create: 'font' } },
      {
        kind: 'steps',
        items: [
          { text: 'Press `New` and pick `Embroidery font`.', see: 'A new, empty font.' },
          { text: 'Type the `Font name`, for example "Magnolia Script".' },
          {
            text: 'Drag the photo into `Photo of the font stitched` and describe it in a few words.',
            see: 'Your photo in the box.',
          },
          { text: 'Write `A sentence about it`.' },
          {
            text: 'In the cards at the side, press `Generate` under `Short name for the website`.',
            see: 'A short version of the name. You do not need to change it.',
          },
          {
            text: 'Pick the `Kind of lettering` in the `Organize` card.',
            see: 'The font guide groups your fonts by this.',
          },
          { text: 'Press `Publish`.', see: 'It is on your guide in about 2 to 3 minutes.' },
        ],
      },
      { kind: 'h', text: 'Two more choices in that card' },
      {
        kind: 'table',
        head: ['Box', 'What it does'],
        rows: [
          ['`A popular pick`', 'Gives the font a small badge. Use it for the ones people ask for.'],
          [
            '`Closest style in the monogram preview`',
            'Adds a link that opens the preview on your home page in the style most like this font.',
          ],
        ],
      },
      {
        kind: 'fold',
        title: 'My new font is not on the font guide',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'A font only shows once it has a photo of it stitched. Open the font, add the photo and press `Publish`.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-thread', 'reorder-photos', 'monogram-preview'] },
    ],
  },
  {
    slug: 'add-a-thread',
    category: SECTION,
    title: 'Add a thread color',
    icon: 'brandKit',
    lead: 'A new color on your Thread Color Chart page.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 5 minutes',
    ready: ["The color's name, and its DMC number if it has one."],
    body: [
      { kind: 'path', items: ['New', 'Thread color'], link: { create: 'threadColor' } },
      {
        kind: 'steps',
        items: [
          { text: 'Press `New` and pick `Thread color`.' },
          { text: 'Type the `Color name`, for example "Navy Blue".' },
          {
            text: 'In `Color code`, type a # and six letters or numbers, for example #1F3A5F.',
            see: 'The spool on the chart is painted in this color.',
          },
          { text: 'Pick its `Color family`, and add the `DMC thread number` if it has one.' },
          { text: 'Press `Generate` under `Short name for the website`.' },
          { text: 'Press `Publish`.', see: 'It is on your chart in about 2 to 3 minutes.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Not sure of the color code?',
        text: 'Search the web for the DMC number and the word "hex", for example "DMC 336 hex". Or ask Nathan.',
      },
      { kind: 'seealso', items: ['add-a-font', 'lists'] },
    ],
  },
  {
    slug: 'add-a-category',
    category: SECTION,
    title: 'Add a shop category',
    icon: 'category',
    lead: 'A new kind of item, such as "Baby gifts", gets its own card on Shop by Item and its own page.',
    diy: 'ask',
    checked: CHECKED,
    takes: 'About 15 minutes',
    ready: ['A name, a short paragraph and a few photos of that kind of item.'],
    body: [
      {
        kind: 'p',
        text: 'This makes a whole new page on your website, and your home page lists it too. Have a quick word with Nathan first, so it looks finished from day one.',
      },
      {
        kind: 'path',
        items: ['Fonts, threads and categories', 'Shop categories'],
        link: { pane: 'fonts-threads-categories;itemCategory' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'Press `New` and pick `Shop category`.' },
          { text: 'Type the `Name of this item` and `A few words about this item`.' },
          {
            text: 'In the `Web address` card at the side, press `Generate`. Keep the address short and simple, like "baby-gifts".',
            see: 'The address of the new page.',
          },
          { text: 'Add a photo for its card in the cards at the side.' },
          {
            text: 'Work through the tabs `Card on Shop by Item` and `Photos and buttons`. The note with each box says where it shows.',
          },
          { text: 'Press `Publish`.' },
          {
            text: 'Open some photos of this kind of item, pick the new category in `What kind of item is it?`, and publish them.',
            see: 'In about 2 to 3 minutes the new page shows those photos.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'The web address has a lock on it',
        body: [
          {
            kind: 'p',
            text: 'It locks after the first Publish, so old links, Google and anything you have printed keep working. If it ever needs to change, Nathan does it.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Take a category down',
        body: [
          {
            kind: 'p',
            text: 'A category is a whole page, so it cannot go to Trash. Ask Nathan.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-photo', 'google-preview', 'what-each-page-is'] },
    ],
  },
];
