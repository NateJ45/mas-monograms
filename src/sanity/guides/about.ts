// Safe to edit by hand
// Site Guide, section "About the Studio". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'About the Studio';
const CHECKED = '2026-12-19';

export const aboutGuides: Guide[] = [
  {
    slug: 'studio-on-your-phone',
    category: SECTION,
    title: 'Put the Studio on my phone like an app',
    icon: 'contact',
    lead: 'Your Hoop Seal becomes a button on your phone that opens the Studio.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes, once',
    body: [
      { kind: 'h', text: 'On an iPhone' },
      {
        kind: 'steps',
        items: [
          { text: 'Open **Safari** and go to mas-monograms.com/studio, then sign in.' },
          { text: 'Tap the `Share` button, the square with an arrow pointing up.' },
          {
            text: 'Scroll down and tap `Add to Home Screen`, then `Add`.',
            see: 'The button is on your phone beside your other apps.',
          },
        ],
      },
      { kind: 'h', text: 'On an Android phone' },
      {
        kind: 'steps',
        items: [
          { text: 'Open **Chrome** and go to mas-monograms.com/studio, then sign in.' },
          { text: 'Tap the three dots at the top right.' },
          {
            text: 'Tap `Add to Home screen` (some phones say `Install app`).',
            see: 'The button is on your phone beside your other apps.',
          },
        ],
      },
      { kind: 'seealso', items: ['quick-update', 'photo-from-phone'] },
    ],
  },
  {
    slug: 'look-and-shortcuts',
    category: SECTION,
    title: 'Light or dark, and quicker keys',
    icon: 'help',
    lead: 'Small things that make the Studio more comfortable. None of them change your website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'Less than a minute',
    body: [
      { kind: 'h', text: 'Light or dark' },
      {
        kind: 'steps',
        items: [
          { text: 'Click the round button with your initials at the top right.' },
          {
            text: 'Under `Appearance`, pick `Light`, `Dark` or `Same as this device`.',
            see: 'The Studio changes color.',
          },
        ],
      },
      { kind: 'h', text: 'More room on the screen' },
      {
        kind: 'p',
        text: 'Click `Collapse menu` at the bottom of the menu. It shrinks to small pictures. Click the same spot to bring the words back.',
      },
      { kind: 'h', text: 'Keys that save time' },
      {
        kind: 'table',
        head: ['On a computer, press', 'To do this'],
        rows: [
          ['**Ctrl** and **K**', 'Search for anything'],
          ['**Ctrl** and **Z**', 'Undo, while typing in a box'],
          ['**?**', 'See all the keys'],
        ],
      },
      { kind: 'p', text: 'On a Mac, use Command in place of Ctrl.' },
      { kind: 'seealso', items: ['find-anything', 'the-editor'] },
    ],
  },
  {
    slug: 'my-notes',
    category: SECTION,
    title: 'My notes and ideas',
    icon: 'text',
    lead: 'A private place for notes about your business, and a list of ideas for growing it.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['My notes and ideas'], link: { pane: 'notes-and-ideas' } },
      {
        kind: 'table',
        head: ['Open this', 'What is in it'],
        rows: [
          [
            '`My notes`',
            'Who you are, your ideal client, how you sound, and who to ask for help. Read it on `Overview`, change it on `Edit notes`.',
          ],
          [
            '`Ideas to grow your studio`',
            'Things to try when you have a quiet week. Pick one at a time.',
          ],
        ],
      },
      {
        kind: 'p',
        text: 'Nothing in here shows on your website. After changing a note, press `Publish` so it is kept.',
      },
      { kind: 'seealso', items: ['get-found-60-day-plan', 'before-asking'] },
    ],
  },
];
