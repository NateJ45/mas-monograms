// Safe to edit by hand
// =============================================================================
// Mary Ann's Site Guide: every guide, its sections, and where the help buttons lead
// =============================================================================
// Written for this site on 2026-12-19 in the shared wiki layout
// (starter PORTS.md card 242, drawn by src/sanity/kit/guide/). This is DATA, not code.
// How to write a guide, with every block: docs/agent/studio-guides.md.
//
// One file per section (getFound is two). This file only joins them up, so a new guide
// goes in its section's file, and a new section needs a line here and in GUIDE_CATEGORIES.
//
// House rules on top of the shared ones (tested by src/lib/guide-site.test.ts):
//   - Never call an unpublished change a "draft" in a sentence. Say "not on your website yet".
//     `Draft` in backticks is fine: it is a label she sees.
//   - Say "about 2 to 3 minutes" for the wait after Publish.
//   - Outside websites (Google, Facebook, Stripe) keep the date their own help pages were
//     last read in `checked`, not the day the words were edited.
// =============================================================================

import type { KitGuideBlock } from '../../lib/guide-wiki.ts';
import type { FieldGuideMap, StudioTarget } from '../../lib/studio-kit.ts';
import { GUIDE_SHOTS } from './shots.ts';
import { startHereGuides } from './startHere.ts';
import { weekGuides } from './week.ts';
import { photoGuides } from './photos.ts';
import { clearanceGuides } from './clearance.ts';
import { wordGuides } from './words.ts';
import { seasonGuides } from './seasons.ts';
import { fontGuides } from './fonts.ts';
import { getFoundMapsGuides } from './getFoundMaps.ts';
import { getFoundSocialGuides } from './getFoundSocial.ts';
import { brandAndPrintGuides } from './brandAndPrint.ts';
import { troubleGuides } from './trouble.ts';
import { aboutGuides } from './about.ts';

export type DiyLevel = 'self' | 'ask' | 'mixed';

/** Where a "Take me there" link goes: a page, a list, a tool, or something new. */
export type PathLink = StudioTarget;

/** Every block a guide can hold: the list in src/lib/guide-wiki.ts. */
export type GuideBlock = KitGuideBlock;

/** Who a guide sends her to when it cannot help. */
export const SITE = { contactName: 'Nathan' };

/** The sections, in the order the contents list them. */
export const GUIDE_CATEGORIES = [
  'Start here',
  'Your week',
  'Photos of my work',
  'Clearance and prices',
  'Words on my website',
  'Notices and seasons',
  'Fonts, threads and categories',
  'Get found',
  'Brand and print',
  "Something's wrong?",
  'About the Studio',
] as const;
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface Guide {
  slug: string;
  category: GuideCategory;
  title: string;
  icon: string;
  lead: string;
  diy: DiyLevel;
  /** The day somebody last followed this page in the Studio (or read the outside website's help). */
  checked?: string;
  /** A second level inside the section, for a section too long for one list. */
  group?: string;
  /** Slugs this guide used to have, or of guides joined into it: their links open this one. */
  was?: string[];
  /** How long the job takes: "About 5 minutes". */
  takes?: string;
  /** What it costs, when money could come into it: "Free". */
  cost?: string;
  /** Things to have ready before starting. */
  ready?: string[];
  body: GuideBlock[];
}

/** A picture nobody has taken yet is left out, not drawn as a stand-in (shots.ts). */
const taken = (block: GuideBlock): boolean =>
  block.kind !== 'shot' || !block.key || block.key in GUIDE_SHOTS;

export const guides: Guide[] = [
  ...startHereGuides,
  ...weekGuides,
  ...photoGuides,
  ...clearanceGuides,
  ...wordGuides,
  ...seasonGuides,
  ...fontGuides,
  ...getFoundMapsGuides,
  ...getFoundSocialGuides,
  ...brandAndPrintGuides,
  ...troubleGuides,
  ...aboutGuides,
].map((guide) => ({ ...guide, body: guide.body.filter(taken) }));

/** "Help for this page": which guides each kind of thing shows, most useful first. */
export const GUIDES_FOR_TYPE: Record<string, string[]> = {
  galleryItem: ['add-a-photo', 'photo-description', 'photo-focus', 'round-hoop', 'reorder-photos'],
  clearanceItem: ['clearance-add', 'clearance-sold', 'change-a-clearance-price', 'stripe-link'],
  clearancePage: ['clearance-add', 'clearance-sold', 'page-words-form'],
  pricingTier: ['change-a-price'],
  pricingPage: ['change-a-price', 'page-words-form', 'google-preview'],
  font: ['add-a-font'],
  fontGuidePage: ['add-a-font', 'page-words-form'],
  threadColor: ['add-a-thread'],
  threadChartPage: ['add-a-thread', 'page-words-form'],
  itemCategory: ['add-a-category', 'google-preview'],
  faqItem: ['questions', 'add-a-question'],
  collection: ['season-page', 'add-a-photo'],
  announcement: ['notice', 'order-deadline', 'away-notice'],
  siteSettings: ['business-details', 'google-listing-upkeep'],
  atelierSettings: ['monogram-preview'],
  studioNotes: ['my-notes', 'before-asking'],
  '*': [
    'edit-on-the-page',
    'page-words-form',
    'google-preview',
    'share-before-publish',
    'made-a-mistake',
  ],
};

/** The "How to" button beside the boxes that are easiest to get wrong (starter card 134). */
export const GUIDE_FOR_FIELD: FieldGuideMap = {
  fields: {
    alt: { guide: 'photo-description' },
    hoopFit: { guide: 'round-hoop' },
    relatedCategory: { guide: 'add-a-photo' },
    sold: { guide: 'clearance-sold' },
    quantityAvailable: { guide: 'clearance-sold', section: 'How many are left' },
    salePrice: { guide: 'change-a-clearance-price' },
    stripePaymentLink: { guide: 'stripe-link' },
    pricePerPiece: { guide: 'change-a-price' },
    hexColor: { guide: 'add-a-thread' },
    endDate: { guide: 'notice', section: 'The full way, with a ready-made notice' },
    photoTags: { guide: 'season-page' },
    answer: { guide: 'add-a-question' },
    googleReviewUrl: {
      guide: 'google-listing-upkeep',
      section: 'Once: get your review link',
    },
    seoTitle: { guide: 'google-preview', section: 'What makes a good one' },
    seoDescription: { guide: 'google-preview', section: 'What makes a good one' },
  },
  types: {},
};
