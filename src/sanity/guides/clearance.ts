// Safe to edit by hand
// Site Guide, section "Clearance and prices". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Clearance and prices';
const CHECKED = '2026-12-19';

export const clearanceGuides: Guide[] = [
  {
    slug: 'clearance-add',
    category: SECTION,
    title: 'Add a clearance item',
    icon: 'category',
    lead: 'A ready-made item for sale, with its own Buy button.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 10 minutes',
    ready: [
      'One or more photos of the item.',
      'The sale price.',
      'Its Stripe payment link. See [Make a Stripe payment link](guide:stripe-link).',
    ],
    body: [
      {
        kind: 'path',
        items: ['New', 'Clearance item'],
        link: { create: 'clearanceItem', template: 'new-clearance-item' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Press `New` and pick `Clearance item`.',
            see: 'A new item opens. Words in [square brackets] are there for you to replace.',
          },
          { text: 'Type the `Name of the item`, for example "Set of 4 napkins, JKL".' },
          {
            text: 'Drag your photos into `Photos`. The first one is the main photo. Describe each one in a few words.',
            see: 'Your photos in a row.',
          },
          { text: 'Fill in `A few words about it`: colors, font, how many in the set.' },
          {
            text: 'In the cards at the side, type `How many are left` and the `Sale price, in dollars`. Just the number; the $ sign is added for you.',
          },
          {
            text: 'Paste the link from Stripe into `Stripe payment link`.',
            see: 'The red note under the box goes away.',
          },
          {
            text: 'Press `Publish`.',
            see: 'It is on your Clearance page in about 2 to 3 minutes.',
          },
          {
            text: 'Open your Clearance page and click Buy on the new item.',
            see: 'Stripe shows the right item and price. Close the page; you do not have to pay to check.',
          },
        ],
      },
      { kind: 'shot', key: 'clearance-new-form' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Show what it used to cost',
        text: 'Fill in `Original price, in dollars` too, and it shows crossed out beside the sale price.',
      },
      { kind: 'seealso', items: ['stripe-link', 'clearance-sold', 'change-a-clearance-price'] },
    ],
  },
  {
    slug: 'clearance-sold',
    category: SECTION,
    title: 'Mark a clearance item sold',
    icon: 'give',
    lead: 'It stays on the page with a Sold badge, and the Buy button goes away.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 1 minute',
    body: [
      { kind: 'h', text: 'The quick way' },
      {
        kind: 'path',
        items: ['Quick update', 'Mark a clearance item sold'],
        link: { tool: 'quick-update' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Quick update` and press `Mark a clearance item sold`.' },
          { text: 'Pick the item that sold, and turn on `Sold`.' },
          {
            text: 'Press `Save it on my website`.',
            see: 'The Buy button is gone in about 2 to 3 minutes. There is no Publish to press.',
          },
        ],
      },
      { kind: 'h', text: 'From the item itself' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Clearance and prices`, then the item.',
            see: 'Its boxes open. `Sold` is in the `Status` card at the side.',
          },
          {
            text: 'Turn on `Sold`, then press `Publish`.',
            see: 'The item moves to the end of your Clearance page, with its badge.',
          },
        ],
      },
      { kind: 'h', text: 'How many are left' },
      {
        kind: 'p',
        text: 'If you have more than one of something, change `How many are left` each time one sells. It does not count down by itself. When it reaches 0, turn on `Sold` as well: the number alone does not take the Buy button away.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Turn off the Stripe link too',
        text: 'In Stripe, open the payment link and choose `Deactivate`. Then nobody can pay for it from an old page.',
      },
      {
        kind: 'fold',
        title: 'Take it off the page altogether',
        body: [
          {
            kind: 'p',
            text: 'A few sold items show customers that your work sells. When you want one gone, open it, click the three dots at the bottom right and choose `Move to Trash`. You can bring it back later.',
          },
        ],
      },
      { kind: 'seealso', items: ['deleted-something', 'clearance-add', 'quick-update'] },
    ],
  },
  {
    slug: 'change-a-clearance-price',
    category: SECTION,
    title: 'Change a clearance price',
    icon: 'give',
    lead: 'There are two prices to change: the one on your website, and the one in Stripe.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Stripe has its own price',
        text: 'The price here is only what your page says. Stripe charges the price on the payment link, so change both.',
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Make a new link at the new price. See [Make a Stripe payment link](guide:stripe-link).',
            see: 'A new link starting with https://buy.stripe.com/',
          },
          {
            text: 'Click `Clearance and prices`, then the item.',
            see: 'The prices and the link are in the `Organize` card at the side.',
          },
          {
            text: 'Change `Sale price, in dollars`, and paste the new link into `Stripe payment link`.',
          },
          {
            text: 'Press `Publish`.',
            see: 'Both are right on your Clearance page in about 2 to 3 minutes.',
          },
          { text: 'Click Buy on your Clearance page.', see: 'Stripe shows the new price.' },
          { text: 'In Stripe, open the old link and choose `Deactivate`.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'If the price in Stripe is already right',
        text: '`Quick update` has `Change a clearance price`. It changes the price on your page without waiting for Publish.',
      },
      { kind: 'seealso', items: ['stripe-link', 'clearance-sold', 'change-a-price'] },
    ],
  },
  {
    slug: 'change-a-price',
    category: SECTION,
    title: 'Change a price on the Pricing page',
    icon: 'give',
    lead: 'Each price is its own small price tag. Open it and type the new number.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'path',
        items: ['Clearance and prices', 'Price tags on the Pricing page'],
        link: { pane: 'clearance-and-prices;pricingTier' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Clearance and prices`, then `Price tags on the Pricing page`.',
            see: 'A list of your price tags.',
          },
          { text: 'Click the one you want.', see: 'Its boxes open.' },
          {
            text: 'In `Price per piece, in dollars`, type just the number, for example 16 or 12.50.',
          },
          {
            text: 'Press `Publish`.',
            see: 'The new price is on your Pricing page in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'shot', key: 'price-tag-form' },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'On your phone',
        text: 'Open `Quick update` and press `Change a price`. It goes up straight away.',
      },
      {
        kind: 'p',
        text: 'Turn on `Make this tag stand out` for the one price you recommend most. Use it on one tag only.',
      },
      { kind: 'seealso', items: ['change-a-clearance-price', 'page-words-form', 'quick-update'] },
    ],
  },
  // Stripe steps last checked 2026-10-05 (Stripe Docs, Payment Links).
  {
    slug: 'stripe-link',
    category: SECTION,
    title: 'Make a Stripe payment link',
    icon: 'give',
    lead: 'Stripe takes the payment when someone clicks Buy. Each clearance item needs its own link.',
    diy: 'ask',
    checked: '2026-10-05',
    takes: 'About 10 minutes',
    cost: "Stripe takes a fee on each sale, and no monthly fee for payment links. Check the current fee on Stripe's own pricing page.",
    ready: [
      'Your Stripe sign-in. If you are not sure you have one, ask Nathan first.',
      "The item's name, sale price and a photo.",
    ],
    body: [
      {
        kind: 'p',
        text: 'This happens in your Stripe account, not in your Studio, and it is about money. Do the first one together with Nathan. After that it is quick.',
      },
      {
        kind: 'path',
        items: ['Stripe', 'Payment Links'],
        link: { url: 'https://dashboard.stripe.com/payment-links' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'Sign in to Stripe.', see: 'A list of any payment links you already have.' },
          {
            text: 'Click `+ New` (or the + sign, then `Payment link`).',
            see: 'A page to describe what you are selling.',
          },
          {
            text: 'Choose `+ Add a new product`. Type the name and price, add a photo, then click `Add product`.',
            see: 'Your item and price, drawn the way the customer will see them.',
          },
          {
            text: 'Click `Create link`.',
            see: 'Your new link, starting with https://buy.stripe.com/, with a button to copy it.',
          },
          {
            text: "Copy the link. In your Studio, paste it into the item's `Stripe payment link` box and press `Publish`.",
            see: 'The Buy button opens this payment page in about 2 to 3 minutes.',
          },
        ],
      },
      {
        kind: 'fold',
        title: "Stripe's page looks different from this",
        body: [
          {
            kind: 'p',
            text: 'Stripe changes its pages now and then. Look for the closest words: New, Add a new product, Create link. If you are unsure, stop and ask Nathan.',
          },
        ],
      },
      { kind: 'seealso', items: ['clearance-add', 'change-a-clearance-price', 'staying-safe'] },
    ],
  },
];
