// Safe to edit by hand
// Site Guide, section "Photos of my work". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Photos of my work';
const CHECKED = '2026-12-19';

export const photoGuides: Guide[] = [
  {
    slug: 'add-a-photo',
    category: SECTION,
    title: 'Add a photo of my work',
    icon: 'image',
    lead: 'It shows in your Style Gallery, and on the page for that kind of item.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes per photo',
    ready: ['The photo. Square ones look best.', 'A few words about what it shows.'],
    body: [
      {
        kind: 'path',
        items: ['New', 'Photo of my work'],
        link: { create: 'galleryItem', template: 'new-photo' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'On `Home`, click the tag `Add a photo of my work`.',
            see: 'A new, empty photo opens.',
          },
          {
            text: 'Drag your photo into the `Photo` box, or click `Upload` and choose it.',
            see: 'Your photo appears after a moment.',
          },
          {
            text: 'In `Describe the photo in a few words`, say what it shows, for example "Navy monogram on a white hand towel".',
          },
          {
            text: 'In the `Organize` card at the side, answer `What kind of item is it?`',
            see: "The photo will also show on that item's page.",
          },
          { text: 'If you know it, pick the font in `Which font did you use?`' },
          {
            text: 'Press `Publish`.',
            see: 'Your photo is in the gallery in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'shot', key: 'photo-new-form' },
      { kind: 'h', text: 'If you want to do more' },
      {
        kind: 'table',
        head: ['Box', 'What it does'],
        rows: [
          ['`Caption`', 'A short line under the photo when someone opens it large.'],
          [
            '`Tags`',
            'Words like "wedding" or "gift". Customers filter the gallery by them, and season pages pick photos by them. Press Enter after each one.',
          ],
          ['`A favorite`', 'Shows this photo before the others.'],
        ],
      },
      {
        kind: 'seealso',
        items: ['photo-description', 'photo-focus', 'photos-that-sell', 'photo-from-phone'],
      },
    ],
  },
  {
    slug: 'photo-from-phone',
    category: SECTION,
    title: 'Add a photo from my phone',
    icon: 'image',
    lead: 'Take it at your worktable and put it in your Style Gallery, without a computer.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 3 minutes',
    ready: ['The finished piece, in good daylight.'],
    body: [
      { kind: 'path', items: ['Quick update', 'Post a photo'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Quick update` and press `Post a photo`.' },
          {
            text: 'Press `Take a photo`, or `Choose from your photos` for one you took earlier.',
            see: 'Your photo shows small, so you can check it is the right one.',
          },
          {
            text: 'In `Describe the photo`, say what it shows, for example "Navy monogram on a white hand towel".',
          },
          {
            text: 'Under `Where should it go?`, pick `My Style Gallery` and type a short title, for example "Hand towel".',
          },
          { text: 'Press `Save as a draft`.', see: 'It is saved, but not on your website yet.' },
          {
            text: 'Press `Open it to check and publish`. Pick `What kind of item is it?`, then press `Publish`.',
            see: "Your photo is in the gallery in about 2 to 3 minutes, and this week's photo job checks itself.",
          },
        ],
      },
      { kind: 'shot', key: 'post-photo-form' },
      {
        kind: 'fold',
        title: 'I posted a photo and it is not in the gallery',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'It is probably still waiting for Publish. Open `Photos of my work`, press `Drafts` above the list, open the photo and press `Publish`.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-photo', 'studio-on-your-phone', 'photos-that-sell'] },
    ],
  },
  {
    slug: 'photo-description',
    category: SECTION,
    title: 'Write a good description for a photo',
    icon: 'text',
    lead: 'A few words help people who cannot see the photo, and help Google show your work.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 1 minute per photo',
    body: [
      {
        kind: 'p',
        text: 'Some customers cannot see well, and their phone reads the page aloud. Your description is what it reads for each photo. Google reads it too.',
      },
      {
        kind: 'steps',
        items: [
          { text: 'Open the photo from `Photos of my work`.' },
          {
            text: 'In `Describe the photo in a few words`, say what someone would see: the item, the thread color, the lettering.',
          },
          {
            text: 'Press `Publish`.',
            see: 'The photo goes by these words in your lists and in search, too.',
          },
        ],
      },
      { kind: 'h', text: 'Good and not so good' },
      {
        kind: 'table',
        head: ['Write this', 'Not this'],
        rows: [
          ['Three-letter monogram in navy on white linen napkins', 'Napkins'],
          ['Pink script name on a gray baby blanket', 'A photo of a baby blanket'],
          ['Gold initials on a black tote bag', 'IMG_2041'],
        ],
      },
      {
        kind: 'p',
        text: 'The [Checkup](guide:the-checkup) lists any photo with no description, with a link straight to it.',
      },
      { kind: 'seealso', items: ['add-a-photo', 'the-checkup'] },
    ],
  },
  {
    slug: 'photo-focus',
    category: SECTION,
    title: 'Choose the most important part of a photo',
    icon: 'image',
    lead: 'Your website trims photos to fit. Tell it which part to keep: the stitching.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 1 minute per photo',
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Open the photo from `Photos of my work`.' },
          {
            text: 'Click the small crop button in the top corner of the photo.',
            see: 'A larger view opens, with a circle on it.',
          },
          {
            text: 'Drag the circle over the stitching.',
            see: 'Small pictures show how it will be trimmed in different shapes.',
          },
          {
            text: 'Close the larger view, then press `Publish`.',
            see: 'The stitching stays in view everywhere in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'seealso', items: ['round-hoop', 'add-a-photo'] },
    ],
  },
  {
    slug: 'round-hoop',
    category: SECTION,
    title: 'Keep a photo out of the round hoops',
    icon: 'image',
    lead: 'Some pages show photos inside a round embroidery hoop. If a photo loses too much in a circle, keep it square.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 1 minute',
    body: [
      {
        kind: 'p',
        text: 'A round hoop trims the corners off. That is lovely for a single monogram, and not for two items side by side.',
      },
      {
        kind: 'steps',
        items: [
          { text: 'Open the photo from `Photos of my work`.' },
          {
            text: 'In the `Organize` card, under `Show it in a round hoop?`, choose `No, keep it to the square gallery views`.',
          },
          {
            text: 'Press `Publish`.',
            see: 'The photo stays in the gallery, but is never put in a round hoop.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'To see which photos you have set this way, press `Square only` above the list in `Photos of my work`.',
      },
      { kind: 'seealso', items: ['photo-focus', 'lists'] },
    ],
  },
  {
    slug: 'reorder-photos',
    category: SECTION,
    title: 'Put my photos in the order I want',
    icon: 'table',
    lead: 'Drag a photo up or down to move it on your website. Other lists work the same way.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes',
    body: [
      {
        kind: 'path',
        items: ['Photos of my work', 'Put photos in order'],
        link: { pane: 'photos;photos-order' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Click `Photos of my work`, then `Put photos in order` at the top of the list.',
            see: 'Your photos, in the order your Style Gallery shows them.',
          },
          {
            text: 'Press and hold the mouse button on the photo you want to move.',
            see: 'The row lifts.',
          },
          {
            text: 'Drag it to its new place and let go.',
            see: 'It stays there. The new order is kept straight away, with no Publish to press.',
          },
          { text: 'Wait 2 or 3 minutes, then refresh your website.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'note',
        title: 'Favorites always come first',
        text: 'A photo with `A favorite` turned on shows before the others, wherever it is in this list.',
      },
      { kind: 'h', text: 'Other lists you can drag' },
      {
        kind: 'table',
        head: ['Open', 'Then'],
        rows: [
          ['`Clearance and prices`', '`Put clearance in order` or `Put price tags in order`'],
          ['`Questions and answers`', '`Put questions in order`'],
          [
            '`Fonts, threads and categories`',
            '`Put fonts in order` or `Put shop categories in order`',
          ],
        ],
      },
      { kind: 'p', text: 'Thread colors sort themselves by color.' },
      { kind: 'seealso', items: ['lists', 'add-a-photo'] },
    ],
  },
  {
    slug: 'my-photo-library',
    category: SECTION,
    title: 'Look through every photo I have added',
    icon: 'image',
    lead: 'My photo library holds every picture on your website, not only the ones in your gallery.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['My photo library'], link: { tool: 'media' } },
      {
        kind: 'p',
        text: 'A photo goes in here by itself when you add it anywhere. You can use it again without uploading it twice.',
      },
      { kind: 'h', text: 'Use a photo you already have' },
      {
        kind: 'steps',
        items: [
          { text: 'Open the page or item that needs the photo, and find its photo box.' },
          { text: 'Click `Select`, then `Media`.', see: 'Your library opens.' },
          { text: 'Click the photo.', see: 'It is in the box.' },
          { text: 'Press `Publish`.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Please do not delete from here',
        text: 'A photo that looks unused may be needed later. Keeping it costs nothing. To take a photo out of your gallery, move it to Trash from `Photos of my work`.',
      },
      { kind: 'seealso', items: ['add-a-photo', 'deleted-something'] },
    ],
  },
  // Advice last checked 2026-10-05.
  {
    slug: 'photos-that-sell',
    category: SECTION,
    title: 'Take photos that sell my work',
    icon: 'image',
    lead: 'People cannot touch your stitching online. A clear, bright photo is what makes them ask for a quote.',
    diy: 'self',
    checked: '2026-10-05',
    takes: 'About 20 minutes for a set of photos',
    cost: 'Free',
    ready: [
      'Your phone, with the lens wiped clean.',
      'A window with daylight, but not direct sun.',
      'A plain background: a white sheet, a linen tea towel or a wooden table.',
    ],
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Turn off the room lights. Use only the daylight, coming from the side.' },
          { text: 'Lay the item flat on your background, or hang it, close to the window.' },
          { text: 'Smooth out creases and remove lint. Tuck away tags and threads.' },
          { text: 'Hold the phone steady, straight above or straight in front. No flash.' },
          { text: 'Tap the screen on the stitching so it is sharp.' },
          {
            text: 'Take several, then pick the best one.',
            see: 'Bright, sharp stitching with no shadows across it.',
          },
        ],
      },
      { kind: 'h', text: 'Photos to take of each piece' },
      {
        kind: 'checklist',
        items: [
          '**Close-up** of the stitching, filling most of the photo.',
          '**The whole item**, so people see what it is.',
          '**In use**: the towel on a rail, the tote on a shoulder.',
          '**Before and after**, if a customer brought their own item.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Keep them looking like a set',
        text: 'Use the same window, the same background and the same time of day.',
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Ask first',
        text: "If a customer's name or a child's name is stitched on it, ask the customer before you share the photo.",
      },
      { kind: 'seealso', items: ['add-a-photo', 'instagram-posts', 'pinterest-account'] },
    ],
  },
];
