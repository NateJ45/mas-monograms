// Safe to edit by hand
// Site Guide, section "Start here". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Start here';
const CHECKED = '2026-12-19';

export const startHereGuides: Guide[] = [
  {
    slug: 'start-here',
    category: SECTION,
    title: 'How your Studio works',
    icon: 'home',
    lead: 'What Publish does, why you wait a moment, and why it is safe to look around.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'This is your **Studio**. It is private. Your **website** is what your customers see. You change things here, and they appear there.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'It is safe to look around',
        text: 'Open things, click around and type. Your website stays exactly as it was until you press `Publish`. The one exception is `Quick update`: its big button puts your change on the website straight away.',
      },
      { kind: 'h', text: 'How a change gets onto your website' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Open what you want to change, from a tag on `Home` or from the menu on the left.',
            see: 'Its boxes fill the screen, with its name across the top.',
          },
          {
            text: 'Type your change in the box.',
            see: 'It is kept as you go. You do not need to save.',
          },
          {
            text: 'Press `Publish`. On a computer it is in the bar at the top; on a phone it is at the bottom.',
            see: 'A note says it is published. The line at the top right counts down while your website updates.',
          },
          {
            text: 'Wait until that line says `Website up to date`, about 2 to 3 minutes. Then refresh your website.',
            see: 'Your change is there.',
          },
        ],
      },
      { kind: 'shot', key: 'publish-button' },
      {
        kind: 'fold',
        title: 'Why the wait?',
        body: [
          {
            kind: 'p',
            text: 'Your website is built ahead of time, so it opens fast for your customers. Each time you press Publish it is built again in the background. That is the 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'h', text: 'When you feel lost' },
      {
        kind: 'p',
        text: 'Click `Home` at the top of the menu. It has a tag for each job you do most, and it says whether your last change is on your website yet.',
      },
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      { kind: 'seealso', items: ['find-your-way', 'made-a-mistake', 'nothing-happened'] },
    ],
  },
  {
    slug: 'find-your-way',
    category: SECTION,
    title: 'Find your way around',
    icon: 'table',
    lead: 'What each thing in the menu on the left is for.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'Everything is in the menu on the left. On your phone, press the `Menu` button at the top to open it. Clicking something else never loses your work.',
      },
      { kind: 'h', text: 'On my table' },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Quick update`', 'Do a small job from your phone.'],
          ['`Photos of my work`', 'Add or change the photos in your Style Gallery.'],
          ['`Messages`', 'See every quote request.'],
          [
            '`Clearance and prices`',
            'Change your clearance items, and the price tags on your Pricing page.',
          ],
        ],
      },
      { kind: 'h', text: 'My website' },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Edit on the page`', 'Click words on your website and change them right there.'],
          ['`Edit my content`', 'See every list and page in one place.'],
          ['`Pages on my website`', 'Change the words on one page, box by box.'],
          ['`Gift guides and seasons`', 'Make a page for Christmas, weddings and so on.'],
          ['`Notices across the top`', 'Put a short line across the top of every page.'],
          ['`Questions and answers`', 'Change what How It Works and Pricing answer.'],
          [
            '`Fonts, threads and categories`',
            'Change your embroidery fonts, thread colors and shop categories.',
          ],
        ],
      },
      { kind: 'h', text: 'My shop' },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`My business details`', 'Change your phone number, email, address or hours.'],
          ['`My photo library`', 'Look through every photo you have added.'],
          ['`Make a QR code`', 'Make one for your tags, cards and signs.'],
          ['`My brand kit`', 'Download your logo, colors and fonts.'],
          ['`My notes and ideas`', 'Read your own notes, and ideas to grow your studio.'],
        ],
      },
      { kind: 'h', text: 'Keep it tidy' },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Checkup`', 'See anything worth fixing, like a photo with no description.'],
          ['`Trash (bring things back)`', 'Get back something you moved to Trash.'],
        ],
      },
      { kind: 'p', text: '`Site Guide`, at the bottom of the menu, brings you back here.' },
      { kind: 'seealso', items: ['find-anything', 'new-button', 'lists', 'what-each-page-is'] },
    ],
  },
  {
    slug: 'find-anything',
    category: SECTION,
    title: 'Find anything quickly',
    icon: 'search',
    lead: 'One box at the top finds photos, pages, tools and these guides.',
    diy: 'self',
    checked: CHECKED,
    takes: 'Less than a minute',
    body: [
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Search or jump to...` at the top. On a computer you can press **Ctrl** and **K** together instead (Command and K on a Mac).',
            see: 'A box opens in the middle of the screen.',
          },
          {
            text: 'Type part of a name, such as "napkins", "pricing" or "QR".',
            see: 'Matches appear as you type. A photo is found by the words that describe it.',
          },
          {
            text: 'Click the one you want, or press Enter for the one that is highlighted.',
            see: 'It opens, ready to use.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Looking for words on a page?',
        text: 'It is quicker to open `Edit on the page`, find them on your website and click them.',
      },
      { kind: 'seealso', items: ['cant-find', 'find-your-way', 'edit-on-the-page'] },
    ],
  },
  {
    slug: 'new-button',
    category: SECTION,
    title: 'Make something new',
    icon: 'page',
    lead: 'The New button at the top right starts a photo, a clearance item, a notice and more, from any screen.',
    diy: 'self',
    checked: CHECKED,
    takes: 'Less than a minute',
    body: [
      {
        kind: 'steps',
        items: [
          {
            text: 'Press `New` at the top right.',
            see: 'A list of what you can make, the ones you use most first.',
          },
          {
            text: 'Pick one, for example `Photo of my work`.',
            see: 'A new one opens, ready to fill in. A notice or a season page first asks which ready-made one to start from.',
          },
          {
            text: 'Fill in the boxes and press `Publish`.',
            see: 'It is on your website in about 2 to 3 minutes.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'I started one by accident',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'If you have not typed anything, click something else in the menu and it is gone. If you have, click the three dots at the bottom right and choose `Move to Trash`.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-photo', 'clearance-add', 'notice', 'add-a-question'] },
    ],
  },
  {
    slug: 'lists',
    category: SECTION,
    title: 'Use your lists',
    icon: 'table',
    lead: 'Photos, clearance items, prices, questions and fonts each have a list. They all work the same way.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'p', text: 'Click a row, or a photo, to open it.' },
      {
        kind: 'table',
        head: ['Along the top', 'What it does'],
        rows: [
          ['Labels such as `For sale` and `Sold`', 'Show only those. The number says how many.'],
          ['`Drafts`', 'Shows the ones with changes you have not published.'],
          [
            '`Hoops` and `List`',
            'Swap between photos in hoops and plain rows. Fonts have `Samples`, and thread colors have `Swatches`.',
          ],
          ['The search box', 'Finds one by its name.'],
          ['The sorting box', 'Changes the order you see here. It does not change your website.'],
        ],
      },
      { kind: 'h', text: 'Do something to one row' },
      {
        kind: 'p',
        text: 'In `List`, click the three dots at the end of a row to open it, see it on your website, publish it or move it to Trash.',
      },
      { kind: 'h', text: 'Do something to several at once' },
      {
        kind: 'steps',
        items: [
          {
            text: 'In `List`, check the small box at the start of each row you want.',
            see: 'A bar appears with the number you have picked.',
          },
          {
            text: 'Press `Publish` or `Move to Trash` in that bar.',
            see: 'Moving to Trash asks you once more before it does anything.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'The order on your website',
        text: 'That has its own list. See [Put my photos in the order I want](guide:reorder-photos).',
      },
      { kind: 'seealso', items: ['reorder-photos', 'the-editor', 'deleted-something'] },
    ],
  },
  {
    slug: 'the-editor',
    category: SECTION,
    title: 'What I see when I change something',
    icon: 'page',
    lead: 'The bar, the big boxes, the small cards at the side and the two Publish buttons.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['What you see', 'What it is for'],
        rows: [
          ['The name, with an arrow before it', 'The arrow takes you back to the list.'],
          ['`Live`', 'What you see is on your website.'],
          ['`Draft`', 'You have changes that are not on your website yet.'],
          [
            '`Publish`, in the bar at the top (at the bottom on a phone)',
            'It puts your changes on your website. It is gray when there is nothing to publish.',
          ],
          [
            '`History`',
            'Every earlier version. See [Bring back an earlier version](guide:earlier-version).',
          ],
          ['The big boxes in the middle', 'The photos and words themselves.'],
          [
            'The small cards at the side',
            'The choices: which kind of item, `Sold`, the prices, the dates. On a phone they come below the big boxes.',
          ],
        ],
      },
      { kind: 'h', text: 'The tabs on a page' },
      {
        kind: 'p',
        text: 'Pages with many boxes have tabs along the top. `All fields` shows every box in one long list. Each of the others shows one part of the page.',
      },
      { kind: 'h', text: 'The small pictures at the top right' },
      {
        kind: 'bullets',
        items: [
          'The question mark is `Help for this page`. It opens the right guides beside what you are working on.',
          '`Before you publish` is a last look for things like a missing description.',
          '`Ready to publish` is a short list of what is left to do. A small label at the bottom, such as "1 to do", means it has something on it. You can still publish.',
        ],
      },
      { kind: 'h', text: 'The How to buttons' },
      {
        kind: 'p',
        text: 'Some boxes have a small button called How to after their description. It opens the guide for that box.',
      },
      { kind: 'seealso', items: ['start-here', 'red-message', 'earlier-version'] },
    ],
  },
];
