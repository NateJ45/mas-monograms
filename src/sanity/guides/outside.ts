// Safe to edit by hand
// =============================================================================
// Names in Mary Ann's guides that are NOT in this Studio (starter PORTS.md card 242)
// =============================================================================
// src/lib/guide-wording.test.ts fails when a guide puts a button, menu or screen in
// `backticks` that this Studio does not have. These really do belong somewhere else, so
// each is listed under where it is found. Never list a Studio name here to quiet the
// test: fix the guide.
// =============================================================================

export const OUTSIDE_NAMES: Record<string, string[]> = {
  Stripe: [
    '+ New',
    'Payment link',
    '+ Add a new product',
    'Add product',
    'Create link',
    'Deactivate',
  ],
  'Google Business Profile': [
    'Manage now',
    'Get started',
    'Edit profile',
    'Performance',
    'Add update',
    'Posts',
    'Learn more',
    'Read reviews',
    'Get more reviews',
  ],
  'Bing Places': ['Import from Google Business Profile', 'Allow'],
  Facebook: [
    'Create Page',
    'Send message',
    'Insights',
    'Boost post',
    'Boost',
    'Ad Center',
    'Pause ad',
  ],
  Instagram: [
    'Professional dashboard',
    'Account type and tools',
    'Switch to professional account',
    'Edit highlight',
    'Edit cover',
  ],
  Pinterest: ['Create a business account', 'Sign up'],
  Nextdoor: ['Claim your free Business Page'],
  "The phone's own menus": ['Share', 'Add to Home Screen', 'Add to Home screen', 'Install app'],
  "Sanity's message about a box it does not know": ['Remove field'],
};
