// Safe to edit by hand
// Site Guide, section "Notices and seasons". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Notices and seasons';
const CHECKED = '2026-12-19';

export const seasonGuides: Guide[] = [
  {
    slug: 'notice',
    category: SECTION,
    title: 'Put up a notice across the top of every page',
    icon: 'notice',
    lead: 'A short line at the top of your website. It comes down by itself after its last day.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes',
    body: [
      { kind: 'h', text: 'The quick way' },
      { kind: 'path', items: ['Quick update', 'Put up a notice'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Quick update` and press `Put up a notice`.' },
          { text: 'Type the words and pick the last day to show it.' },
          {
            text: 'Press `Put it on my website`.',
            see: 'It is across the top of every page in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'h', text: 'The full way, with a ready-made notice' },
      {
        kind: 'p',
        text: 'Use this to choose the first day, a link or how it looks.',
      },
      { kind: 'path', items: ['Notices across the top'], link: { pane: 'notices' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Notices across the top`, then `Put up a notice`.',
            see: 'Three ready-made ones: an order-by date for a holiday, new clearance items, and a week away.',
          },
          { text: 'Pick one and fill in the words in [square brackets].' },
          {
            text: 'Choose `Take it down after` in the card at the side. Leave `First day to show it` empty to show it as soon as you publish.',
          },
          {
            text: 'Press `Publish`.',
            see: 'It appears on its first day and goes after its last.',
          },
        ],
      },
      { kind: 'shot', key: 'notice-templates' },
      { kind: 'h', text: 'Take one down early' },
      {
        kind: 'p',
        text: 'Open it, turn off `Show it on my website` and press `Publish`.',
      },
      {
        kind: 'fold',
        title: 'I put up two notices and only one shows',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'Only one shows at a time. If two are up on the same day, the one marked `Important (a midnight blue band)` wins.',
          },
        ],
      },
      { kind: 'seealso', items: ['order-deadline', 'away-notice', 'season-page'] },
    ],
  },
  {
    slug: 'order-deadline',
    category: SECTION,
    title: 'Put up a holiday order deadline',
    icon: 'times',
    lead: "Tell customers the last day to order for Christmas, Mother's Day or a wedding.",
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      { kind: 'path', items: ['Quick update', 'Order deadline'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Quick update` and press `Order deadline`.' },
          { text: 'Type the occasion, for example "Christmas".' },
          { text: 'Pick the last day you can take an order.' },
          {
            text: 'Leave `Your own words` empty, or type your own.',
            see: 'Left empty, it reads "Order by December 1 to have it in time for Christmas."',
          },
          {
            text: 'Press `Put it on my website`.',
            see: 'It is across the top of every page in about 2 to 3 minutes, and comes down by itself after the last day.',
          },
        ],
      },
      { kind: 'shot', key: 'deadline-form' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Put it up early',
        text: 'Four to six weeks before the day gives people time to decide. A [gift guide page](guide:season-page) does even more.',
      },
      { kind: 'seealso', items: ['my-year', 'season-page', 'notice'] },
    ],
  },
  {
    slug: 'away-notice',
    category: SECTION,
    title: 'Tell people I am away',
    icon: 'event',
    lead: 'A notice says when you are back, so nobody thinks their request was lost.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'path',
        items: ['Quick update', 'I am away for a while'],
        link: { tool: 'quick-update' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Quick update` and press `I am away for a while`.' },
          {
            text: 'Pick the last day you are away. Pick the first day too, if it is not today.',
          },
          {
            text: 'Leave `What it says` empty, or type your own words.',
            see: 'Left empty, it reads "I am away until" and the day, and that you will answer quote requests when you are back.',
          },
          {
            text: 'Press `Put it on my website`.',
            see: 'It shows from the first day to the last, then comes down by itself.',
          },
        ],
      },
      { kind: 'shot', key: 'away-form' },
      { kind: 'seealso', items: ['quote-requests', 'notice'] },
    ],
  },
  {
    slug: 'season-page',
    category: SECTION,
    title: 'Make a gift guide or a season page',
    icon: 'event',
    lead: 'A page of your work for one occasion: Christmas, weddings, graduation, back to school, Mother\u2019s Day or a new baby.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes',
    ready: [
      'A few photos of your work for that season, already in `Photos of my work`.',
      'The date people should order by, if there is one.',
    ],
    body: [
      { kind: 'path', items: ['Gift guides and seasons'], link: { pane: 'collections' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Gift guides and seasons`, then `Start a season page`.',
            see: 'Six ready-made pages, one for each season.',
          },
          { text: 'Pick one and fill in the words in [square brackets].' },
          {
            text: 'In the cards at the side, press `Generate` under `Web address`.',
            see: 'The page gets its own address, like mas-monograms.com/collections/christmas-gift-guide/',
          },
          { text: 'In the side cards, fill in the date to order by too, if there is one.' },
          {
            text: 'Open the `Photos and items` tab. Check the tags in `Show photos of my work with these tags`, and pick the `Items to start from`.',
            see: 'Every photo of yours with one of those tags will show on the page.',
          },
          { text: 'Press `Publish`.', see: 'The page is on your website in about 2 to 3 minutes.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Tag a photo, and it joins the page',
        text: 'Give a new photo the tag "christmas" in its `Tags` box, press Publish, and it shows on the Christmas page as well.',
      },
      { kind: 'h', text: 'Tell people it is there' },
      {
        kind: 'bullets',
        items: [
          'Put up a [notice](guide:notice) across the top that links to it.',
          'Add it to the `Top menu` in `My business details`.',
          'Share the link on Facebook.',
        ],
      },
      {
        kind: 'fold',
        title: 'My season page has no photos on it',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'None of your photos has one of its tags yet. Open a few photos, add the tag and press Publish on each. Or pick photos by hand in the `Photos and items` tab.',
          },
        ],
      },
      { kind: 'seealso', items: ['notice', 'add-a-photo', 'my-year'] },
    ],
  },
];
