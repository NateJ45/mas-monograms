// Safe to edit by hand
// =============================================================================
// The Studio's interface for MAS Monograms: "the worktable"
// =============================================================================
// The ONE site-owned file for the shared interface in src/sanity/interface/ (PORTABLE, names no
// site; starter PORTS.md card 241). The design and its reasons: docs/agent/studio-design.md. What
// can go in here: docs/agent/studio-interface.md. Her own cards and pictures: src/sanity/worktable/.
//
// Two rules for this file:
//   - Mary Ann's names stay. She has learned "Edit my content", "Photos of my work" and the rest.
//   - Her jobs come before the website's parts, so photos, quote requests and clearance lead.
// =============================================================================
import { BasketIcon } from '@sanity/icons/Basket';
import { BellIcon } from '@sanity/icons/Bell';
import { BlockquoteIcon } from '@sanity/icons/Blockquote';
import { BookIcon } from '@sanity/icons/Book';
import { CalendarIcon } from '@sanity/icons/Calendar';
import { CogIcon } from '@sanity/icons/Cog';
import { ColorWheelIcon } from '@sanity/icons/ColorWheel';
import { CreditCardIcon } from '@sanity/icons/CreditCard';
import { DocumentsIcon } from '@sanity/icons/Documents';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { DownloadIcon } from '@sanity/icons/Download';
import { EditIcon } from '@sanity/icons/Edit';
import { HelpCircleIcon } from '@sanity/icons/HelpCircle';
import { HomeIcon } from '@sanity/icons/Home';
import { ImageIcon } from '@sanity/icons/Image';
import { ImagesIcon } from '@sanity/icons/Images';
import { LinkIcon } from '@sanity/icons/Link';
import { SortIcon } from '@sanity/icons/Sort';
import { TagIcon } from '@sanity/icons/Tag';
import { TextIcon } from '@sanity/icons/Text';
import { TrashIcon } from '@sanity/icons/Trash';
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { largeArtFrom } from '../lib/studio-large-art';
import { STAFF_TYPE, WEEK_TYPE } from '../lib/studio-kit';
import { TRASH_TYPE } from '../lib/studio-trash';
import { SHARE_RECORD_TYPE } from '../lib/preview-share';
import { SHOP_TIME_ZONE } from '../lib/worktable';
import { DESK } from './studioTargets';
import { brandIcon, typeIcon } from './brandIcons';
import { COLLECTIONS, PHOTO_NAME } from './worktable/collections';
import { EmptyHoop } from './worktable/EmptyHoop';
import { ComingUpCard, FreshOffTheHoop, YourPagesCard } from './worktable/HomeCards';
import { MenuBrand } from './worktable/MenuBrand';
import './worktable/worktable.css';

/** The Google boxes every page type shares. */
const GOOGLE = ['seoPreview', 'seoTitle', 'seoDescription', 'seoImage'];

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: SHOP_TIME_ZONE,

  menu: {
    treatment: 'dark',
    texture: 'url(/studio-art/weave-midnight.svg)',
    marker: 'bar', // drawn as a gold running stitch in worktable.css
    headings: 'plain',
    width: 288,
    brand: MenuBrand,
    recent: 3,
    groups: [
      { title: '', tools: ['home'] },
      {
        title: 'On my table',
        tools: [
          'quick-update',
          { title: 'Photos of my work', to: { pane: DESK.photos }, icon: ImagesIcon },
          'messages',
          { title: 'Clearance and prices', to: { pane: DESK.clearance }, icon: TagIcon },
        ],
      },
      {
        title: 'My website',
        tools: [
          'presentation',
          'structure',
          { title: 'Pages on my website', to: { pane: DESK.pages }, icon: DocumentsIcon },
          { title: 'Gift guides and seasons', to: { pane: DESK.collections }, icon: CalendarIcon },
          { title: 'Notices across the top', to: { pane: DESK.notices }, icon: BellIcon },
          { title: 'Questions and answers', to: { pane: DESK.questions }, icon: HelpCircleIcon },
          {
            title: 'Fonts, threads and categories',
            to: { pane: DESK.reference },
            icon: ColorWheelIcon,
          },
        ],
      },
      {
        title: 'My shop',
        tools: [
          { title: 'My business details', to: { pane: DESK.business }, icon: CogIcon },
          'media',
          'qr-codes',
          'brand-kit',
          { title: 'My notes and ideas', to: { pane: DESK.notesAndIdeas }, icon: BookIcon },
        ],
      },
      {
        title: 'Keep it tidy',
        tools: [
          'checkup',
          'report',
          { title: 'Trash (bring things back)', to: { pane: DESK.trash }, icon: TrashIcon },
        ],
      },
    ],
    foot: ['site-guide'],
    hidden: ['schedules', 'releases'],
    icons: { 'qr-codes': LinkIcon, 'brand-kit': DownloadIcon },
    hints: {
      'quick-update': 'The short jobs, made for your phone',
      structure: 'Every list, page and setting in one place',
      presentation: 'Change the words while you look at the real page',
      messages: 'Quote requests from your website',
      media: 'Every picture you have uploaded',
      'qr-codes': 'For tags, cards and signs',
      'brand-kit': 'Logos, colors, fonts and pictures to download',
      checkup: 'Things on your website that need a look',
      'site-guide': 'How to do every job, step by step',
    },
  },

  // Direction D, measured pairs: docs/agent/studio-design.md "Colors and contrast".
  colors: {
    light: {
      ground: '#F4EEE3',
      card: '#FBF8F1',
      ink: '#26312E',
      muted: '#5A5148',
      rule: '#DDD3C0',
      soft: '#EAE3D4',
      tint: '#F1DFD7',
      accent: '#8C3A2E',
      accentDark: '#6E2C22',
      onAccent: '#FFFFFF',
      link: '#28486B',
      ring: '#28486B',
      rail: '#0F1B2D',
      railInk: '#E6DFD1',
      railMark: '#D9B15F',
      railEdge: '#0F1B2D',
    },
    dark: {
      ground: '#1A1512',
      card: '#26201B',
      ink: '#F4EEE3',
      muted: '#C8C0B0',
      rule: '#453C33',
      soft: '#332C25',
      tint: '#3D3018',
      accent: '#F0D58A',
      accentDark: '#E4C373',
      onAccent: '#1A1512',
      link: '#F0D58A',
      ring: '#F0D58A',
      rail: '#0F1B2D',
      railInk: '#E6DFD1',
      railMark: '#D9B15F',
      railEdge: '#172A42',
    },
    tones: {
      light: {
        ok: { fg: '#2F5A45', bg: '#DDE2D0', bd: '#C3CDB2' },
        warn: { fg: '#6B4716', bg: '#F3E6C8', bd: '#E2CFA9' },
        alert: { fg: '#FFFFFF', bg: '#8C3A2E', bd: '#8C3A2E' },
        info: { fg: '#1C3550', bg: '#DCE4EC', bd: '#BFCEDC' },
        quiet: { fg: '#5A5148', bg: '#EAE3D4', bd: '#DDD3C0' },
        draft: { fg: '#5A5148', bg: '#FBF8F1', bd: '#847A63' },
      },
      dark: {
        ok: { fg: '#B9D3BF', bg: '#24352B', bd: '#3A5344' },
        warn: { fg: '#F0D58A', bg: '#3D3018', bd: '#5E4B26' },
        alert: { fg: '#FFFFFF', bg: '#8C3A2E', bd: '#A9503F' },
        info: { fg: '#BFD3E6', bg: '#1C3550', bd: '#34557A' },
        quiet: { fg: '#C8C0B0', bg: '#332C25', bd: '#4D443A' },
        draft: { fg: '#C8C0B0', bg: '#26201B', bd: '#8A7F70' },
      },
    },
  },

  // `scale` enlarges the interface's own text. Sanity's forms get her larger type from
  // readableTheme.ts, so sanity.config.ts hands the interface the kit's plain theme: never both.
  type: { headingWeight: 500, corners: 6, scale: 1.2 },

  home: {
    arrangement: 'split',
    greeting: 'filled',
    thumbnail: false, // the home page draws on a canvas, so a still of it is blank
    cards: [
      ['needs', 'week', FreshOffTheHoop, YourPagesCard],
      ['website', ComingUpCard, 'recent', 'visitors', 'rail'],
    ],
    // Drawn as kraft hang tags in worktable.css; the main one is claret.
    actions: [
      {
        title: 'Add a photo of my work',
        target: { create: 'galleryItem', template: 'new-photo' },
        icon: typeIcon('galleryItem'),
        main: true,
      },
      {
        title: 'See my quote requests',
        target: { tool: 'messages' },
        icon: brandIcon('contact'),
      },
      {
        title: 'Mark something sold',
        target: { tool: 'quick-update' },
        icon: typeIcon('clearanceItem'),
      },
      {
        title: 'Change a price',
        target: { pane: `${DESK.clearance};${DESK.priceTable}` },
        icon: typeIcon('pricingTier'),
      },
      {
        title: 'Put up a notice',
        target: { create: 'announcement' },
        icon: typeIcon('announcement'),
      },
      {
        title: 'Change my phone number or email',
        target: { doc: 'siteSettings', field: 'phone' },
        icon: typeIcon('siteSettings'),
      },
    ],
  },

  content: {
    homes: { [DESK.pages]: DESK.pagesBoard },
    hiddenTypes: [
      'studioGuide',
      'studioNotes',
      'studioPlaybook',
      TRASH_TYPE,
      WEEK_TYPE,
      STAFF_TYPE,
      SHARE_RECORD_TYPE,
    ],
    names: { galleryItem: PHOTO_NAME, announcement: 'coalesce(internalTitle, message)' },
    overview: [
      'galleryItem',
      'clearanceItem',
      'pricingTier',
      'collection',
      'announcement',
      'faqItem',
      'font',
      'threadColor',
    ],
    icons: {
      galleryItem: ImageIcon,
      clearanceItem: TagIcon,
      pricingTier: CreditCardIcon,
      faqItem: HelpCircleIcon,
      font: TextIcon,
      threadColor: ColorWheelIcon,
      itemCategory: BasketIcon,
      collection: CalendarIcon,
      announcement: BellIcon,
      siteSettings: CogIcon,
      homePage: HomeIcon,
      shopIndexPage: BasketIcon,
      styleGalleryPage: ImagesIcon,
      pricingPage: CreditCardIcon,
      howItWorksPage: BlockquoteIcon,
      requestAQuotePage: EditIcon,
      fontGuidePage: TextIcon,
      threadChartPage: ColorWheelIcon,
      atelierSettings: EditIcon,
      clearancePage: TagIcon,
      legalPage: DocumentTextIcon,
      [DESK.photos]: ImagesIcon,
      [DESK.photosOrder]: SortIcon,
      [DESK.qrCodes]: LinkIcon,
      [DESK.brandKit]: DownloadIcon,
      [DESK.notesAndIdeas]: BookIcon,
      [DESK.trash]: TrashIcon,
    },
    // The same things, in the same order, as CREATE_MENU in sanity.config.ts; the notices and the
    // season pages ask which ready-made one to start from.
    newItems: [
      {
        title: 'Photo of my work',
        to: { create: 'galleryItem', template: 'new-photo' },
        icon: ImageIcon,
      },
      {
        title: 'Clearance item',
        to: { create: 'clearanceItem', template: 'new-clearance-item' },
        icon: TagIcon,
      },
      {
        title: 'Question and answer',
        to: { create: 'faqItem', template: 'new-question' },
        icon: HelpCircleIcon,
      },
      { type: 'announcement', title: 'Notice' },
      { type: 'collection', title: 'Gift guide or season page' },
      { type: 'pricingTier', title: 'Price tag' },
      { type: 'font', title: 'Embroidery font' },
      { type: 'threadColor', title: 'Thread color' },
      { type: 'itemCategory', title: 'Shop category' },
    ],
    collections: COLLECTIONS,
  },

  editor: {
    // No page here is built from sections, so there is no section editor.
    sections: false,
    // Short forms, and her business details (its own tabs), read best in one column.
    plain: ['pricingTier', 'threadColor', 'siteSettings', 'studioNotes', 'studioPlaybook'],
    // Her way to take a thing down is Trash, which she can undo. One way is enough.
    takeOff: false,
    layouts: {
      galleryItem: {
        // The photo is the work here, so it stays in the wide column.
        cards: { image: [], organize: ['relatedCategory', 'relatedFont', 'featured', 'hoopFit'] },
      },
      clearanceItem: {
        cards: {
          status: ['sold', 'quantityAvailable'],
          organize: ['salePrice', 'originalPrice', 'stripePaymentLink', 'featured'],
        },
      },
      faqItem: { cards: { organize: ['showOnHowItWorks', 'showOnPricing', 'category'] } },
      font: { cards: { organize: ['styleTag', 'popular', 'atelierStyle'] } },
      itemCategory: {
        cards: {
          web: ['slug'],
          image: ['cardImage'],
          organize: ['startingPrice', 'featured'],
          google: GOOGLE,
        },
      },
      collection: {
        cards: { web: ['slug'], image: ['heroImage'], organize: ['orderBy'], google: GOOGLE },
      },
      announcement: {
        cards: { status: ['enabled'], organize: ['startDate', 'endDate', 'style'] },
      },
      legalPage: {
        cards: {
          web: ['slug'],
          organize: ['lastUpdated', 'lastUpdatedLabel'],
          google: GOOGLE,
        },
      },
    },
  },

  // Friendly last looks in her words. They never block Publish. The Checkup's own rules
  // (checkupRules.ts) look at the same things after publishing.
  ready: {
    // Her starting points hold words in [square brackets] for her to fill in.
    placeholder: /\[(?:the|how|what|who|a few|your|first|last)\b[^\]]*\]/i,
    skip: ['threadColor', 'siteSettings', 'studioNotes', 'studioPlaybook', 'atelierSettings'],
    rules: {
      galleryItem: [
        { field: 'image', kind: 'filled', what: 'the photo' },
        {
          field: 'relatedCategory',
          kind: 'filled',
          what: 'the kind of item',
          todo: 'Pick the kind of item',
          detail: 'Then the photo also shows on that item page, such as Hats or Totes.',
        },
      ],
      clearanceItem: [
        { field: 'name', kind: 'filled', what: 'the name' },
        { field: 'images', kind: 'filled', what: 'a photo' },
        { field: 'salePrice', kind: 'filled', what: 'the sale price' },
        {
          field: 'stripePaymentLink',
          kind: 'filled',
          what: 'the Buy button link',
          detail: 'Without it nobody can buy this. Nathan can make one for you.',
          unless: 'sold',
        },
      ],
      pricingTier: [
        { field: 'label', kind: 'filled', what: 'the words on the tag' },
        { field: 'pricePerPiece', kind: 'filled', what: 'the price per piece' },
      ],
      faqItem: [
        { field: 'question', kind: 'filled', what: 'the question' },
        { field: 'answer', kind: 'filled', what: 'your answer' },
      ],
      font: [
        { field: 'name', kind: 'filled', what: 'the name of the font' },
        {
          field: 'previewImage',
          kind: 'filled',
          what: 'a picture of the font',
          detail: 'Customers pick a font by how it looks.',
        },
      ],
      announcement: [
        { field: 'message', kind: 'filled', what: 'the words of the notice' },
        {
          field: 'endDate',
          kind: 'filled',
          what: 'the last day to show it',
          todo: 'Pick the last day to show it',
          detail: 'Then it comes down by itself.',
        },
      ],
      collection: [
        { field: 'name', kind: 'filled', what: 'the name of the page' },
        { field: 'slug', kind: 'slug', what: 'this page' },
        { field: 'intro', kind: 'filled', what: 'the opening words' },
        {
          field: 'seoDescription',
          kind: 'google',
          what: 'a short description for Google',
          fallback: 'intro',
        },
      ],
    },
  },

  // A notice comes down by itself here, so a finished one is never "still showing".
  stale: [
    {
      kind: 'quiet',
      type: 'galleryItem',
      dateField: '_createdAt',
      days: 45,
      name: 'Photos of my work',
      one: 'photo',
    },
    {
      kind: 'untouched',
      types: ['homePage', 'aboutPage', 'pricingPage', 'howItWorksPage'],
      days: 365,
    },
  ],

  // No page here has an "archived" box.
  pageTypes: [],

  // One editor: Home's "Needs you" and the count on Messages already say it.
  bell: { hide: true },

  // One large drawing a screen (starter card 249); the monogrammed tote stands for an empty gallery list.
  // Home used to show hoop-thread.svg as its own picture (home.art, 262px); put that line back to restore it.
  largeArt: largeArtFrom('/studio-art/large', undefined, { galleryItem: 'edit' }),

  emptyArt: { checkup: EmptyHoop, image: EmptyHoop, publishing: EmptyHoop, page: EmptyHoop },

  // The order a visitor meets them, as in the old page list (components/PreviewNavigator.tsx).
  preview: {
    pages: [
      { type: 'homePage', label: 'Home' },
      { type: 'howItWorksPage', label: 'How It Works' },
      { type: 'pricingPage', label: 'Pricing' },
      { type: 'aboutPage', label: 'About' },
      { type: 'requestAQuotePage', label: 'Request a Quote' },
      { type: 'shopIndexPage', label: 'Shop by Item' },
      { type: 'styleGalleryPage', label: 'Style Gallery' },
      { type: 'fontGuidePage', label: 'Font & Lettering Guide' },
      { type: 'threadChartPage', label: 'Thread Color Chart' },
      { type: 'clearancePage', label: 'Clearance' },
      { type: 'thankYouPage', label: 'Thank You' },
      { type: 'notFoundPage', label: '404 page' },
    ],
  },
};
