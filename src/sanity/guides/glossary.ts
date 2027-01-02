// Safe to edit by hand
// =============================================================================
// The words Mary Ann's guides explain on hover, and in the Site Guide's A to Z
// =============================================================================
// Starter PORTS.md card 243. An entry with the same `word` as a shared one replaces it.
// She knows embroidery better than we do, so these say what a word means on HER website and
// in the Studio, never what a hoop is.
// =============================================================================

import type { GlossaryEntry } from '../../lib/guide-glossary.ts';

export const GLOSSARY: GlossaryEntry[] = [
  // ── In the Studio ──────────────────────────────────────────────────────────
  {
    word: 'Quick update',
    means:
      'The page with one big button for each small job, made for your phone. All but a photo go on your website without pressing Publish.',
    guide: 'quick-update',
  },
  {
    word: 'Tag',
    means:
      'Two things. On Home, a button that takes you to a job. On a photo, a word such as "wedding" that customers can filter the gallery by.',
    guide: 'add-a-photo#If you want to do more',
    mark: false,
  },
  {
    word: 'Favorite',
    means: 'A photo that shows before the others in your Style Gallery.',
    also: ['a favorite'],
    guide: 'reorder-photos',
  },
  {
    word: 'Notice',
    means:
      'A short line across the top of every page of your website. It comes down by itself after the last day you pick.',
    guide: 'notice',
  },
  {
    word: 'Season page',
    means:
      'A page of your work for one occasion, such as Christmas or weddings. A gift guide is the same thing.',
    also: ['gift guide', 'gift guide page'],
    guide: 'season-page',
  },
  {
    word: 'Shop category',
    means:
      'One kind of item you stitch, such as towels or hats. Each has a card on Shop by Item and its own page.',
    also: ['shop categories'],
    guide: 'add-a-category',
  },
  {
    word: 'Quote request',
    means:
      'What a customer sends you with the form on your website, asking what something would cost.',
    guide: 'quote-requests',
  },
  {
    word: 'Brand kit',
    means: 'Your logo, colors, fonts and ready-made pictures, all in one place to download.',
    guide: 'brand-kit-anywhere',
  },
  {
    word: 'Draft',
    means: 'A change you have made that is not on your website yet. Press Publish to put it there.',
    guide: 'the-editor',
  },
  {
    word: 'Share link',
    means:
      'A web address that shows someone a change before it is on your website. It stops working after an hour.',
    guide: 'share-before-publish',
  },
  {
    word: 'Checkup',
    means:
      'A list of things worth fixing on your website, each with a button that takes you to it.',
    guide: 'the-checkup',
  },
  {
    word: 'Trash',
    means: 'Where things you remove wait, so you can bring them back.',
    guide: 'deleted-something',
  },
  // ── On your website ────────────────────────────────────────────────────────
  {
    word: 'Style Gallery',
    means: 'The page with all your photos, where customers look for ideas.',
    guide: 'add-a-photo',
  },
  {
    word: 'Clearance',
    means: 'Finished items that are ready to buy now, at a lower price, with a Buy button.',
    guide: 'clearance-add',
  },
  {
    word: 'Price tag',
    means: 'One price on your Pricing page, with its own short list of what is included.',
    guide: 'change-a-price',
  },
  {
    word: 'Buy button',
    means: 'The button on a clearance item. It opens the page where the customer pays.',
    guide: 'stripe-link',
  },
  {
    word: 'Round hoop',
    means: 'The round frame some of your photos sit in on the website. It trims the corners off.',
    guide: 'round-hoop',
  },
  {
    word: 'Monogram preview',
    means:
      'The part of your home page where visitors type names or initials and see them stitched.',
    more: 'It puts the letters of a name in the right order by itself.',
    guide: 'monogram-preview',
  },
  {
    word: 'Proof',
    means: 'The lettering and colors you show a customer to agree on before you stitch anything.',
    guide: 'monogram-preview#Two things to keep',
  },
  {
    word: 'Monogram style',
    means:
      'One of the five ways the preview can set the letters: Classic Trio, Script, Block, Circle or Single Letter.',
    more: 'Each font can be matched to the closest style, so its link opens the preview looking right.',
    guide: 'add-a-font#Two more choices in that card',
  },
  {
    word: 'DMC number',
    means: 'The number the thread maker DMC gives a color, so anyone can find the same one.',
    also: ['DMC thread number'],
    guide: 'add-a-thread',
  },
  {
    word: 'Color code',
    means:
      'A # and six letters or numbers that mean one exact color, such as #1F3A5F. Paste it anywhere to get the same color.',
    also: ['hex'],
    guide: 'brand-colors-and-fonts',
  },
  // ── Your logo and printing ─────────────────────────────────────────────────
  {
    word: 'Hoop Seal',
    means: 'Your round logo: the embroidery hoop with your letters inside.',
    guide: 'brand-kit-anywhere',
  },
  {
    word: 'Thread wordmark',
    means: 'Your wide logo: MAS Monograms written out, with a gold thread under it.',
    also: ['wordmark'],
    guide: 'brand-kit-anywhere',
  },
  {
    word: 'QR code',
    means: 'A square pattern people scan with a phone camera to open a page, with nothing to type.',
    guide: 'qr-codes',
  },
  {
    word: 'SVG',
    means:
      'A picture file that stays sharp at any size. Give this kind to a print shop or a sign maker.',
    guide: 'brand-kit-anywhere#Which button',
  },
  {
    word: 'PNG',
    means: 'An ordinary picture file. It works in Facebook, Word, Canva and email.',
    guide: 'brand-kit-anywhere#Which button',
  },
  // ── Outside your website ───────────────────────────────────────────────────
  {
    word: 'Stripe',
    means: 'The company that takes card payments when someone presses Buy, and pays you.',
    guide: 'stripe-link',
  },
  {
    word: 'Payment link',
    means:
      'A web address that opens a page to pay for one item. You make it in Stripe and paste it here.',
    also: ['Stripe payment link'],
    guide: 'stripe-link',
  },
  {
    word: 'Google listing',
    means:
      'The free box about your business on Google Search and Maps, with your phone, photos and stars. Google calls it a Business Profile.',
    also: ['Google Business Profile'],
    guide: 'google-business-profile',
  },
  {
    word: 'Review link',
    means: 'A web address that opens the box where a customer can leave you a Google review.',
    guide: 'google-listing-upkeep#Once: get your review link',
  },
  {
    word: 'Facebook Page',
    means: 'A page for your business. It is separate from your own Facebook.',
    guide: 'facebook-page',
  },
  {
    word: 'Bio',
    means: 'The short lines about you at the top of an Instagram or Facebook page.',
    guide: 'make-profiles-match',
  },
  {
    word: 'Hashtag',
    means: 'A word with # in front. People who search for that word can find your post.',
    guide: 'instagram-posts',
  },
  {
    word: 'Pin',
    means: 'A photo saved on Pinterest, with a link back to your website.',
    guide: 'pinterest-account',
  },
  {
    word: 'Board',
    means: 'A collection of pins on Pinterest, like a folder.',
    guide: 'pinterest-account',
  },
  {
    word: 'Boost',
    means: 'Paying Facebook to show one of your posts to more people.',
    guide: 'simple-online-ads',
  },
];

/** Shared words her Studio has no use for: it has no page builder, and says some things its own way. */
export const GLOSSARY_LEAVE_OUT: string[] = [
  'Section',
  'Slug',
  'Alt text',
  'Redirect',
  'Short link',
  'Template',
  'Saved section',
  'Synced section',
  'Hotspot',
  'Live preview',
  'Banner message',
  'Popup',
  'Search description',
  'Archive',
  'Field',
  'Hero',
];
