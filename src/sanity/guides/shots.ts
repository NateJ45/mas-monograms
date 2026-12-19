// Safe to edit by hand
// =============================================================================
// This site's pictures of the Studio for the Site Guide (PORTS.md card 130)
// =============================================================================
// A guide asks for a picture by KEY, so the guide text stays the same on every
// site while each site draws its own screenshots:
//
//     { kind: 'shot', key: 'publish-button' }          // in guides/content.ts
//
// and this file says what that key shows on THIS site: the image in
// public/guide-shots/ and the marks laid over it. A key with no entry here
// is left out of the guide (content.ts). Adding a capture is: save a WebP under
// public/guide-shots/ (crop to the useful part, cover any avatar or personal
// name, under about 150 KB), add its entry below, and the guide picks it up.
//
// Positions are PERCENT of the picture, so a recapture at another size keeps
// its marks. To place one from a capture, divide the pixel position inside the
// cropped image by its width or height and multiply by 100. See
// docs/agent/studio-kit.md ("Real captures in the guides") for the recipe, and
// src/lib/guide-shots.test.ts for what is checked (the file exists, the alt text
// is there, the marks sit inside the picture).
//
// Shape of an entry: GuideShotData in src/lib/studio-look.ts.
// =============================================================================

import type { GuideShotData } from '../../lib/studio-look.ts';

export const GUIDE_SHOTS: Record<string, GuideShotData> = {
  // Taken 2026-12-19 on the test bench (tools/studio-bench), with made-up items and no
  // avatar or name in view.
  'home-weekly': {
    src: '/guide-shots/home-weekly.webp',
    alt: 'The "My weekly 15 minutes" card on Home: five jobs in a line, two of them checked, with buttons to open Messages and the Checkup.',
    width: 574,
    height: 628,
    marks: [
      { kind: 'stone', x: 69, y: 12.4, label: 'A check means it is done for this week.' },
      { kind: 'stone', x: 45, y: 57, label: 'A button takes you straight to the job.' },
    ],
  },
  'publish-button': {
    src: '/guide-shots/publish-button.webp',
    alt: 'The top of an open item: the way back to the list, a note that it is up to date on the website, and the Publish button at the right.',
    width: 610,
    height: 180,
    marks: [{ kind: 'ring', x: 76.9, y: 32, w: 22.8, h: 29 }],
  },
  'price-tag-form': {
    src: '/guide-shots/price-tag-form.webp',
    alt: 'A price tag in the editor: the name on the tag, and the box for the price per piece in dollars.',
    width: 610,
    height: 400,
    marks: [{ kind: 'ring', x: 4, y: 82, w: 92, h: 11.5 }],
  },
  'photo-new-form': {
    src: '/guide-shots/photo-new-form.webp',
    alt: 'A new photo in the editor: the Photo box with its Upload button, and the box to describe the photo in a few words.',
    width: 610,
    height: 460,
    marks: [{ kind: 'ring', x: 60.5, y: 43, w: 16, h: 8 }],
  },
  'clearance-new-form': {
    src: '/guide-shots/clearance-new-form.webp',
    alt: 'A new clearance item in the editor: the name of the item and, below it, the Sold switch.',
    width: 610,
    height: 460,
    marks: [{ kind: 'stone', x: 24, y: 63, label: 'Turn Sold on when it sells.' }],
  },
  'question-form': {
    src: '/guide-shots/question-form.webp',
    alt: 'A new question and answer in the editor: a box for the question, and a box for the answer with a small toolbar.',
    width: 610,
    height: 460,
    marks: [],
  },
  'notice-templates': {
    src: '/guide-shots/notice-templates.webp',
    alt: 'The window that asks what a new notice should start from: an order date, new clearance items, or being away.',
    width: 638,
    height: 296,
    marks: [],
  },
  'quick-update-tiles': {
    src: '/guide-shots/quick-update-tiles.webp',
    alt: 'Quick update on a phone: big buttons for Post a photo, Mark a clearance item sold and Change a price.',
    width: 400,
    height: 770,
    marks: [{ kind: 'ring', x: 4, y: 32.5, w: 92, h: 20 }],
  },
  'deadline-form': {
    src: '/guide-shots/deadline-form.webp',
    alt: 'The Order deadline form on a phone: what it is for, the last day to order, your own words, and the button that puts it on the website.',
    width: 400,
    height: 770,
    marks: [{ kind: 'ring', x: 4, y: 89.5, w: 92, h: 8.5 }],
  },
  'away-form': {
    src: '/guide-shots/away-form.webp',
    alt: 'The I am away for a while form on a phone: first and last day away, what it says, and the button that puts it on the website.',
    width: 400,
    height: 732,
    marks: [{ kind: 'ring', x: 4, y: 89, w: 92, h: 9 }],
  },
  'post-photo-form': {
    src: '/guide-shots/post-photo-form.webp',
    alt: 'Post a photo on a phone: a note saying to pick My Style Gallery, three numbered steps, and the buttons to take or choose a photo.',
    width: 400,
    height: 764,
    marks: [{ kind: 'ring', x: 4, y: 91, w: 92, h: 8 }],
  },
};
