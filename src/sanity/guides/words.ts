// Safe to edit by hand
// Site Guide, section "Words on my website". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Words on my website';
const CHECKED = '2026-12-19';

export const wordGuides: Guide[] = [
  {
    slug: 'edit-on-the-page',
    category: SECTION,
    title: 'Change words by clicking them on the page',
    icon: 'text',
    lead: 'The easiest way: look at your website, click the words, type the new ones.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      { kind: 'path', items: ['Edit on the page'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Edit on the page` in the menu on the left.',
            see: 'Your website appears, with a list of your pages beside it.',
          },
          { text: 'Click the page you want in the list.', see: 'That page shows.' },
          {
            text: 'Click the words you want to change.',
            see: 'A box opens with those words in it.',
          },
          {
            text: 'Type your new words.',
            see: 'The page changes as you type. Only you can see it for now.',
          },
          {
            text: 'Press `Publish`.',
            see: 'Your customers see it in about 2 to 3 minutes.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'Press `Phone` above the page to see how it looks on a phone, and `Desktop` to go back.',
      },
      {
        kind: 'fold',
        title: 'I click the words and nothing opens',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'Look for `Edit mode` above the page and turn it on. When it is off, the page works like your real website, so a click follows the link instead.',
          },
          {
            kind: 'p',
            text: 'Still nothing? Change it from the menu on the left instead. See [Change the words on a page, box by box](guide:page-words-form).',
          },
        ],
      },
      { kind: 'seealso', items: ['page-words-form', 'share-before-publish', 'what-each-page-is'] },
    ],
  },
  {
    slug: 'page-words-form',
    category: SECTION,
    title: 'Change the words on a page, box by box',
    icon: 'page',
    lead: 'Every heading and sentence on a page has its own box.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      { kind: 'path', items: ['Pages on my website'], link: { pane: 'pages' } },
      {
        kind: 'steps',
        items: [
          { text: 'Click `Pages on my website`.', see: 'Your pages, one card each.' },
          {
            text: 'Click the page you want.',
            see: 'Its boxes open. The tabs along the top go in the same order as the page, from the top down.',
          },
          {
            text: 'Click a tab such as `Top of the page`, then find the box. The note with each box says where it shows.',
            see: 'For example, `Headline` is the big heading at the very top.',
          },
          { text: 'Type your new words, then press `Publish`.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'A box you leave empty is hidden',
        text: 'Many boxes say "Leave it empty to hide it". The page simply leaves that line out.',
      },
      { kind: 'seealso', items: ['edit-on-the-page', 'what-each-page-is', 'red-message'] },
    ],
  },
  {
    slug: 'what-each-page-is',
    category: SECTION,
    title: 'What each page on my website is for',
    icon: 'page',
    lead: 'Your pages, in the order you find them under Pages on my website.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Pages on my website'], link: { pane: 'pages' } },
      {
        kind: 'table',
        head: ['Page', 'What it is for'],
        rows: [
          ['`Home page`', 'Your front page, the first thing most visitors see.'],
          ['`Shop by Item page`', 'A card for each kind of item. Each card opens its own page.'],
          [
            '`Style Gallery page`',
            'The words around your photos. The photos are in `Photos of my work`.',
          ],
          [
            '`Pricing page`',
            'The words around your price tags. The prices are in `Clearance and prices`.',
          ],
          ['`How It Works page`', 'The steps of ordering from you, and questions.'],
          ['`About page`', 'Your story.'],
          [
            '`Request a Quote page`',
            'The form customers fill in. You can change every question on it.',
          ],
          [
            '`Font and Lettering Guide page`, `Thread Color Chart page`',
            'Help customers pick. The fonts and colors have their own lists.',
          ],
          ['`Monogram preview`', 'On your home page, where visitors try their initials.'],
          ['`Clearance page`', 'The words around your clearance items.'],
          ['`Thank You page`', 'Shows right after someone sends the quote form.'],
          ['`"Page not found" page`', 'Shows when someone follows a broken link.'],
          [
            '`Privacy, terms and other legal pages`',
            'The small print. Ask Nathan before you change these.',
          ],
        ],
      },
      { kind: 'seealso', items: ['page-words-form', 'edit-on-the-page'] },
    ],
  },
  {
    slug: 'business-details',
    category: SECTION,
    title: 'Change my phone number, email, address or hours',
    icon: 'contact',
    lead: 'They live in one place and show all over your website, so you change them once.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes',
    body: [
      {
        kind: 'path',
        items: ['My business details'],
        link: { doc: 'siteSettings', field: 'phone' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'Click `My business details`.' },
          {
            text: 'Find `Phone number`, `Email address`, `Business address` or `Opening hours`, and type the new details.',
          },
          {
            text: 'Press `Publish`.',
            see: 'In about 2 to 3 minutes your phone and email are right at the foot of every page and in the menu on phones. Google reads your address and hours from here too.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Change them everywhere else too',
        text: 'Google, Facebook, Instagram and anywhere else you are listed. Google trusts a business more when the details match.',
      },
      { kind: 'seealso', items: ['make-profiles-match', 'google-listing-upkeep'] },
    ],
  },
  {
    slug: 'questions',
    category: SECTION,
    title: 'Change a question and answer',
    icon: 'question',
    lead: 'The questions customers ask most, on your How It Works and Pricing pages.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes',
    body: [
      { kind: 'path', items: ['Questions and answers'], link: { pane: 'questions' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Questions and answers`.',
            see: 'Your questions, with the pages each one shows on.',
          },
          { text: 'Click the one you want to change.' },
          { text: 'Change the words in `Question` or `Answer`.' },
          {
            text: 'Press `Publish`.',
            see: 'The new words are on your website in about 2 to 3 minutes.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'To show it on another page, or hide it, use `Show on the How It Works page` and `Show on the Pricing page` in the card at the side.',
      },
      { kind: 'seealso', items: ['add-a-question', 'reorder-photos'] },
    ],
  },
  {
    slug: 'add-a-question',
    category: SECTION,
    title: 'Add a question and answer',
    icon: 'question',
    lead: 'For something customers keep asking.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      {
        kind: 'path',
        items: ['New', 'Question and answer'],
        link: { create: 'faqItem', template: 'new-question' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Press `New` and pick `Question and answer`.',
            see: 'A new one opens. Words in [square brackets] are there for you to replace.',
          },
          { text: 'Type the question the way a customer would ask it.' },
          { text: 'Type your answer in two or three sentences of your own.' },
          {
            text: 'In the card at the side, choose where it shows: `Show on the How It Works page`, `Show on the Pricing page`, or both. Pick a `Topic`.',
            see: 'Questions on the same topic are kept together on the page.',
          },
          { text: 'Press `Publish`.', see: 'It is on your website in about 2 to 3 minutes.' },
        ],
      },
      { kind: 'shot', key: 'question-form' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'On your phone',
        text: 'Open `Quick update` and press `Add a question and answer`. It goes on your How It Works page straight away.',
      },
      { kind: 'seealso', items: ['questions', 'quick-update', 'quote-requests'] },
    ],
  },
  {
    slug: 'monogram-preview',
    category: SECTION,
    title: 'Change the words in the Monogram preview',
    icon: 'text',
    lead: 'The part of your home page where visitors type names or initials and see them stitched.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      {
        kind: 'path',
        items: ['Pages on my website', 'Monogram preview'],
        link: { doc: 'atelierSettings' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Pages on my website`, then `Monogram preview`.',
            see: 'Its boxes open, with tabs such as `Words above the preview` and `Who is it for?`.',
          },
          { text: 'Click a tab and find the box. The note with each box says where it shows.' },
          {
            text: 'Type your new words, then press `Publish`.',
            see: 'The preview uses them in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'h', text: 'Who is it for?' },
      {
        kind: 'p',
        text: 'Visitors say who the monogram is for and type the names. Your website puts the letters in order, and a line under the boxes says how to read them. They can also choose letters only and type their own.',
      },
      {
        kind: 'table',
        head: ['Who', 'Big middle letter', 'Letters all one size'],
        rows: [
          ['One person: Mary Ann Stone', 'M S A, with the last name in the middle', 'M A S'],
          ['A couple: Emily and Daniel Walker', 'E W D, with the last name in the middle', 'E W D'],
        ],
      },
      {
        kind: 'bullets',
        items: [
          'The order is part of the website, so it is not a box you can change. If you do it another way, tell Nathan.',
          'Every word around it is yours, on the tab `Who is it for?`. The example names it starts with are there too.',
          'Some boxes have a word in curly brackets, such as {letter} or {name}. Your website puts the real one there, so please keep it.',
          'The same rule, with three stitched samples, is on your `Font and Lettering Guide page`. Its words are on the tab `Which letter goes where`.',
        ],
      },
      { kind: 'h', text: 'Two things to keep' },
      {
        kind: 'bullets',
        items: [
          'The note that this is only a preview, and that you confirm a proof before stitching. It protects you. Change its words if you like, but keep what it says.',
          'Your own name or made-up ones in the examples, never a real customer.',
        ],
      },
      { kind: 'seealso', items: ['page-words-form', 'add-a-font'] },
    ],
  },
  {
    slug: 'google-preview',
    category: SECTION,
    title: 'See how my page will look on Google',
    icon: 'link',
    lead: 'Each page has a drawing of how it shows on Google and when someone shares it. It changes as you type.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      { kind: 'path', items: ['Pages on my website'], link: { pane: 'pages' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open a page from `Pages on my website`.' },
          {
            text: 'Click the last tab, `Google and sharing`, then click the line `Google and sharing (you rarely need to change this)` to open it.',
            see: '`How this looks on Google`, with your page drawn the way Google shows it.',
          },
          {
            text: 'Change `Title in Google and on the browser tab` and `Short description for Google`.',
            see: 'The drawing changes as you type, and a note says whether the length is good.',
          },
          {
            text: 'If you like, add a `Picture when this page is shared`.',
            see: 'A card shows how the link will look on Facebook or in a text message.',
          },
          {
            text: 'Press `Publish`.',
            see: 'Your website has the new words in about 2 to 3 minutes. Google itself can take days or weeks to notice.',
          },
        ],
      },
      { kind: 'h', text: 'What makes a good one' },
      {
        kind: 'p',
        text: 'Say what the page is and where you are, in words a customer would search for. For example: "Custom monogrammed towels, St. Matthews, SC". Keep the title to about 50 to 60 letters, and the description to about 150 to 160.',
      },
      {
        kind: 'p',
        text: 'You do not have to fill these in. An empty box uses your usual title and a general description.',
      },
      { kind: 'seealso', items: ['page-words-form', 'tell-google-site-exists'] },
    ],
  },
  {
    slug: 'share-before-publish',
    category: SECTION,
    title: 'Show someone a page before I publish',
    icon: 'message',
    lead: 'Copy a link that shows your changes to a friend or a customer, before they are on your website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Open the page or photo you changed.' },
          {
            text: 'Click the three dots at the bottom right, and choose `Copy a link so someone can see this before it is on your website`.',
            see: 'A note says "Link copied".',
          },
          {
            text: 'Paste the link into an email or a text message, and send it.',
            see: 'They see the page with your changes. They do not need to sign in.',
          },
          { text: 'When you are both happy, press `Publish`.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'The link lasts about an hour',
        text: 'After that it stops working, which keeps your unfinished changes private. For another look, copy a new one.',
      },
      {
        kind: 'fold',
        title: 'I cannot find the button, or it says the link would not work',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'The button is on your pages, shop categories, photos, clearance items, price tags, questions, fonts and thread colors. It is not on season pages, `My business details`, `Monogram preview` or the legal pages.',
          },
          {
            kind: 'p',
            text: 'It works from your Studio on your real website address (your website, then /studio), not from a test copy on a computer.',
          },
        ],
      },
      { kind: 'seealso', items: ['edit-on-the-page', 'google-preview'] },
    ],
  },
];
