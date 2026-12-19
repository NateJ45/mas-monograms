// Safe to edit by hand
// Site Guide, section "Something's wrong?". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = "Something's wrong?";
const CHECKED = '2026-12-19';

export const troubleGuides: Guide[] = [
  {
    slug: 'nothing-happened',
    category: SECTION,
    title: 'I pressed Publish and nothing changed',
    icon: 'times',
    lead: 'Almost always, the website needs a few more minutes, or your browser is showing an old copy.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      {
        kind: 'steps',
        items: [
          {
            text: 'Look at the line at the top right of the Studio. If it says it is updating, wait for `Website up to date`, about 2 to 3 minutes.',
          },
          {
            text: 'Refresh your website. On a computer, hold **Ctrl** and press **F5** (on a Mac, hold Command and Shift and press R). On a phone, pull the page down from the top.',
            see: 'Your change.',
          },
          {
            text: 'Still the old version? Open what you changed and look beside its name.',
            see: '`Live` means it is published. `Draft` means it is still waiting: press `Publish`.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Still not there after 10 minutes',
        text: 'Tell Nathan which page you changed and roughly when. Nothing you published is lost.',
      },
      { kind: 'seealso', items: ['start-here', 'before-asking'] },
    ],
  },
  {
    slug: 'made-a-mistake',
    category: SECTION,
    title: 'I made a mistake',
    icon: 'trash',
    lead: 'Most mistakes can be taken back in a click or two.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    was: ['undo-a-change'],
    body: [
      {
        kind: 'table',
        head: ['What happened', 'What to do'],
        rows: [
          ['I typed the wrong thing just now', 'Undo it: see the steps below.'],
          ['I have not pressed Publish yet', 'Your website has not changed. Undo it, or leave it.'],
          [
            'I pressed Publish',
            '[Bring back an earlier version](guide:earlier-version), or put the words right and publish again.',
          ],
          [
            'I moved something to Trash',
            '[Bring it back](guide:deleted-something). It takes one click.',
          ],
        ],
      },
      { kind: 'h', text: 'Undo something you have not published' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click the three dots beside `Publish` at the bottom right.',
            see: 'A short menu opens.',
          },
          {
            text: 'Choose `Undo last change`.',
            see: 'Your last change goes away. Do it again to go back one more step.',
          },
          { text: 'Went too far? Choose `Redo` in the same menu.', see: 'The change comes back.' },
        ],
      },
      {
        kind: 'p',
        text: 'To throw away everything since you last published, choose `Discard changes` in the same menu. It is only there when you have changes waiting.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Quicker on a computer',
        text: 'While you are typing in a box, press **Ctrl** and **Z** together (Command and Z on a Mac).',
      },
      { kind: 'seealso', items: ['earlier-version', 'deleted-something'] },
    ],
  },
  {
    slug: 'earlier-version',
    category: SECTION,
    title: 'Bring back an earlier version',
    icon: 'trash',
    lead: 'Every change is kept for a while, even after you publish. You can look back and pick one.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'steps',
        items: [
          {
            text: 'Open the page or item, and click `History` near the top.',
            see: 'A list of every change beside it, the newest first, with the day and time.',
          },
          {
            text: 'Click one from before the mistake.',
            see: 'The boxes show the words as they were then.',
          },
          {
            text: 'To go back to it, press `Revert to revision` at the bottom, and say yes.',
            see: 'Your boxes hold the old words again.',
          },
          { text: 'Read it over, then press `Publish`.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'It brings back everything, not one box',
        text: 'Anything else you changed on that page since then goes back too. If you only need one sentence, copy it from the old version and paste it into the new one.',
      },
      {
        kind: 'fold',
        title: 'The version I want is not in the list',
        body: [
          {
            kind: 'p',
            text: 'The list only goes back so far. Tell Nathan which page it was and roughly which day. The website keeps its own copies too.',
          },
        ],
      },
      { kind: 'seealso', items: ['made-a-mistake', 'deleted-something'] },
    ],
  },
  {
    slug: 'deleted-something',
    category: SECTION,
    title: 'I moved something to Trash by mistake',
    icon: 'trash',
    lead: 'It is kept there, and one click brings it back.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      { kind: 'path', items: ['Trash (bring things back)'], link: { pane: 'trash' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Trash (bring things back)` near the bottom of the menu.',
            see: 'Everything you moved to Trash, the most recent first.',
          },
          { text: 'Click the thing you want back.' },
          { text: 'Press `Bring it back` at the bottom right.', see: 'A note says "It is back".' },
          {
            text: 'Wait 2 or 3 minutes, then refresh your website.',
            see: 'It is there again. If it was never published, the note says it still needs Publish.',
          },
        ],
      },
      { kind: 'h', text: 'Move something to Trash on purpose' },
      {
        kind: 'p',
        text: 'Open it, click the three dots beside `Publish`, choose `Move to Trash`, then `Yes, move it to Trash`. It comes off your website in about 2 to 3 minutes, with no Publish to press.',
      },
      {
        kind: 'p',
        text: 'Pages and shop categories cannot go to Trash, because each one is a whole page on your website. Ask Nathan if you want one taken down.',
      },
      {
        kind: 'fold',
        title: 'It says something cannot go in the Trash yet',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'Something else uses it, for example a photo that names that font. The message says what. Change that first, then try again.',
          },
        ],
      },
      { kind: 'seealso', items: ['made-a-mistake', 'earlier-version'] },
    ],
  },
  {
    slug: 'cant-find',
    category: SECTION,
    title: 'I cannot find something',
    icon: 'search',
    lead: 'Try these in order.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Search or jump to...` at the top and type a word you remember, such as "napkins" or "navy".',
            see: 'Photos are found by their description, and pages and tools by their name.',
          },
          {
            text: 'Looking for words on a page? Open `Edit on the page`, find them on your website and click them.',
          },
          {
            text: 'In a list, press `All` above it.',
            see: 'Everything in that list. Clearance items, for example, open on `For sale`, so a sold one is hidden at first.',
          },
          {
            text: 'Look in `Trash (bring things back)`.',
          },
        ],
      },
      { kind: 'seealso', items: ['find-anything', 'find-your-way', 'deleted-something'] },
    ],
  },
  {
    slug: 'red-message',
    category: SECTION,
    title: 'A red message will not go away',
    icon: 'checkup',
    lead: 'Red means a box needs something before you can publish. Yellow is only a tip.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 3 minutes',
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Read the red words. They say what is missing.' },
          {
            text: 'Cannot see which box? Click the small label at the bottom, such as "1 to do", or `Ready to publish` at the top right.',
            see: 'A list of what is left.',
          },
          { text: 'Click `Show me` on a line.', see: 'It takes you to the box it means.' },
          {
            text: 'Fill in the box as the note says.',
            see: 'The red goes away, and you can press `Publish`.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'A common one is words still in [square brackets]. They came with the ready-made version and are waiting for yours.',
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'One button never to press',
        text: '`Remove field` can show up under a message about something the Studio does not know. It deletes what was in it for good. Leave it and tell Nathan.',
      },
      {
        kind: 'fold',
        title: 'The red message makes no sense',
        body: [
          {
            kind: 'p',
            text: 'Then it is a fault in the Studio, not something you did. Take a photo of the screen and send it to Nathan.',
          },
        ],
      },
      { kind: 'seealso', items: ['the-editor', 'before-asking'] },
    ],
  },
  // The line "Who to ask" is added to this guide from My notes (studioNotes.helpContact) by
  // src/sanity/components/SiteGuideTool.tsx.
  {
    slug: 'before-asking',
    category: SECTION,
    title: 'Ask for help',
    icon: 'help',
    lead: 'A short check first, then what to tell Nathan so he can help you quickly.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes',
    body: [
      {
        kind: 'checklist',
        items: [
          'I pressed `Publish`, and waited 3 minutes.',
          'I refreshed my website.',
          'I looked at the `Checkup`, under Keep it tidy in the menu.',
        ],
      },
      { kind: 'h', text: 'What to tell Nathan' },
      {
        kind: 'copy',
        label: 'Copy this and fill it in',
        text: 'What I was trying to do:\nWhich page or item it was:\nWhat I expected to happen:\nWhat happened instead:',
      },
      {
        kind: 'p',
        text: 'A picture of your screen helps most of all. On a Windows computer, press the Windows key, Shift and S together. On a phone, press the side and volume-up buttons together.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Asking is never a bother',
        text: 'A confusing Studio is something Nathan can fix, not something you have to work around.',
      },
      { kind: 'seealso', items: ['nothing-happened', 'made-a-mistake'] },
    ],
  },
];
