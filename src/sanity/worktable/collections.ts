// Safe to edit by hand
// =============================================================================
// What each of her lists shows as a table: names, tabs and the one extra column
// =============================================================================
// Read by src/sanity/studioInterface.config.ts (content.collections). Anything left out is worked
// out from the schema. The `groq` pieces are evaluated per document; a tab's `filter` too.
// =============================================================================
import type { CollectionOverride } from '../../lib/studio-collections';
import { FontSamples, HoopWall, ThreadCard } from './views';

/** A photo has no title of its own, so its name is the words that describe it. */
export const PHOTO_NAME = 'coalesce(image.alt, image.caption, "A photo that needs a few words")';

const dollars = (field: string) => `"$" + string(${field})`;

export const COLLECTIONS: Record<string, CollectionOverride> = {
  galleryItem: {
    title: 'Photos of my work',
    noun: 'photos',
    one: 'photo',
    newLabel: 'Add a photo of my work',
    explain: 'Your Style Gallery. Use "Put in order" to choose which ones come first.',
    emptyLead: 'Add the first one and your Style Gallery begins.',
    extraLabel: 'Kind of item',
    dateLabel: null,
    hasThumb: true,
    view: { label: 'Hoops', component: HoopWall, first: true },
    tabs: [
      'all',
      { key: 'favorite', label: 'Favorites', filter: 'featured == true' },
      // Its key is also how the hoop wall knows to draw a photo square.
      { key: 'square', label: 'Square only', filter: 'hoopFit == "poor"' },
      'drafts',
    ],
    groq: { title: PHOTO_NAME, extra: 'relatedCategory->name', thumb: 'image.asset->url' },
  },
  clearanceItem: {
    title: 'Clearance items for sale',
    noun: 'clearance items',
    one: 'clearance item',
    newLabel: 'Add a clearance item',
    explain: 'Ready-made pieces with their own Buy button.',
    extraLabel: 'Price',
    dateLabel: null,
    hasThumb: true,
    tabs: [
      { key: 'sale', label: 'For sale', filter: 'sold != true' },
      { key: 'sold', label: 'Sold', filter: 'sold == true' },
      'drafts',
      'all',
    ],
    defaultTab: 'sale',
    groq: {
      title: 'name',
      thumb: 'images[0].asset->url',
      extra: `select(defined(salePrice) => ${dollars('salePrice')} + select(defined(originalPrice) => ", was " + ${dollars('originalPrice')}, "") + select(defined(quantityAvailable) => ", " + string(quantityAvailable) + " left", ""), "No price yet")`,
    },
  },
  pricingTier: {
    title: 'Price tags on the Pricing page',
    noun: 'price tags',
    one: 'price tag',
    newLabel: 'Add a price tag',
    explain: 'Open one, change the number, then Publish.',
    extraLabel: 'Price per piece',
    tabs: ['all', 'drafts'],
    groq: {
      title: 'label',
      extra: `select(defined(pricePerPiece) => ${dollars('pricePerPiece')}, "No price yet")`,
    },
  },
  faqItem: {
    title: 'Questions and answers',
    noun: 'questions',
    one: 'question',
    newLabel: 'Add a question',
    extraLabel: 'Shown on',
    tabs: ['all', 'drafts'],
    groq: {
      title: 'question',
      extra:
        'select(showOnHowItWorks == true && showOnPricing == true => "How It Works and Pricing", showOnHowItWorks == true => "How It Works", showOnPricing == true => "Pricing", "Not shown yet")',
    },
  },
  font: {
    title: 'Embroidery fonts',
    noun: 'fonts',
    one: 'font',
    newLabel: 'Add a font',
    extraLabel: 'Style',
    hasThumb: true,
    view: { label: 'Samples', component: FontSamples, first: true },
    tabs: ['all', { key: 'popular', label: 'Popular', filter: 'popular == true' }, 'drafts'],
    groq: {
      title: 'name',
      thumb: 'previewImage.asset->url',
      extra:
        'select(styleTag == "classic" => "Classic", styleTag == "script" => "Script", styleTag == "block" => "Block", styleTag == "modern" => "Modern", styleTag == "monogram" => "Monogram", "")',
    },
  },
  threadColor: {
    title: 'Thread colors',
    noun: 'thread colors',
    one: 'thread color',
    newLabel: 'Add a thread color',
    extraLabel: 'Thread number',
    hasThumb: true,
    view: { label: 'Swatches', component: ThreadCard, first: true },
    tabs: ['all', 'drafts'],
    groq: {
      title: 'name',
      extra: 'coalesce(dmcNumber, "")',
      // The color itself, as a one-square picture (the schema checks hexColor is #RRGGBB).
      thumb: `select(defined(hexColor) => "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Crect width='1' height='1' fill='%23" + string::split(hexColor, "#")[1] + "'/%3E%3C/svg%3E")`,
    },
  },
  itemCategory: {
    title: 'Shop categories (Hats, Totes...)',
    noun: 'shop categories',
    one: 'shop category',
    newLabel: 'Add a shop category',
    explain: 'Each one is a page on your website, so check with Nathan before adding one.',
    extraLabel: 'Starting price',
    hasThumb: true,
    tabs: ['all', 'drafts'],
    groq: {
      title: 'name',
      thumb: 'coalesce(cardImage.asset->url, heroImages[0].asset->url)',
      extra: 'startingPrice',
    },
  },
  collection: {
    title: 'Gift guides and seasons',
    noun: 'season pages',
    one: 'season page',
    newLabel: 'Start an empty one',
    explain: 'A page of your work for one season or occasion.',
    emptyLead: 'Start from a ready-made page: Christmas, weddings, graduation and more.',
    extraLabel: 'Order by',
    dateLabel: null,
    hasThumb: true,
    defaultSort: { key: 'updated', dir: 'desc' },
    groq: {
      title: 'name',
      thumb: 'coalesce(heroImage.asset->url, photos[0]->image.asset->url)',
      extra: 'orderBy',
    },
  },
  announcement: {
    title: 'Notices across the top',
    noun: 'notices',
    one: 'notice',
    newLabel: 'Start an empty one',
    explain: 'A short line on every page. It comes down by itself after its last day.',
    emptyLead: 'Start from one that is already worded.',
    dateLabel: 'Dates',
    extraLabel: null,
    defaultSort: { key: 'updated', dir: 'desc' },
    tabs: [
      'all',
      {
        key: 'showing',
        label: 'Showing',
        filter:
          'enabled != false && (!defined(startDate) || dateTime(startDate) <= dateTime(now())) && (!defined(endDate) || dateTime(endDate) >= dateTime(now()))',
      },
      {
        key: 'soon',
        label: 'Coming up',
        filter: 'enabled != false && defined(startDate) && dateTime(startDate) > dateTime(now())',
      },
      {
        key: 'finished',
        label: 'Finished',
        filter: 'enabled == false || (defined(endDate) && dateTime(endDate) < dateTime(now()))',
      },
    ],
    groq: { title: 'coalesce(internalTitle, message)' },
  },
  legalPage: {
    title: 'Privacy, terms and other legal pages',
    noun: 'legal pages',
    one: 'legal page',
    explain: 'Adding a new one is a job for Nathan.',
    dateLabel: 'Last updated',
    tabs: ['all'],
    groq: { title: 'title', date: 'lastUpdated' },
  },
};
