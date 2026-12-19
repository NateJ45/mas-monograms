// Safe to edit by hand
// Site Guide, section "Brand and print". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Brand and print';
const CHECKED = '2026-12-19';

export const brandAndPrintGuides: Guide[] = [
  // Matched to the built tool on 2026-10-05 (second pass): every quoted word is from QR_COPY in
  // src/sanity/qrCopy.ts (step titles "Where should the QR code take people?", "Where will you put
  // it?", "Your QR code"; destination titles; placement titles; "Words under the code", "Put my seal
  // in the middle", "Background" with White, "Name this batch (you can skip this)" with the month
  // fallback; buttons "Download for printing (SVG)", "Download picture (PNG)", "Print this", "Copy
  // the link", "Start again"; review route "Paste your Google review link here", g.page/r/.../review
  // hint, saved on this computer, "Keep it in My business details"; missing social "Add my
  // {platform} link"; printing tips; "100% or Actual size"). Sizes are sizeText() of the placements
  // in src/lib/qr/placements.ts (tag and card 0.8 to 1 in, insert 1 to 1.5, flyer and box 1.5 to 2,
  // sign 2.5 to 3). Links carry utm_source=qr&utm_medium=<placement>&utm_campaign=<batch or YYYY-MM>
  // (src/lib/qr/url.ts); the owner quote email row "Where they found you" is describeUtm() in
  // src/lib/utm.ts (example string taken from src/lib/quote-email.test.ts). Background size guidance
  // (2 cm minimum, 4-module quiet zone, 10:1 distance rule) checked 2026-10-05 via wavecnct.com and
  // qrcodesunlimited.com; the tool sizes are within it.
  {
    slug: 'qr-codes',
    category: SECTION,
    title: 'Make a QR code',
    icon: 'link',
    lead: 'The little square people scan with a phone camera to open your website. Put one on everything you hand out.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 10 minutes',
    cost: 'Free to make',
    ready: ['Where you will put it: a tag, a card, a flyer or a sign.', 'Your phone, to test it.'],
    body: [
      { kind: 'path', items: ['Make a QR code'], link: { tool: 'qr-codes' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Under `Where should the QR code take people?`, pick one. `Ask for a quote` suits most things. For a thank-you card, pick `Leave me a Google review`.',
          },
          {
            text: 'Under `Where will you put it?`, pick the place, such as `A business card`.',
            see: 'Your code, the words under it, and how big to print it.',
          },
          {
            text: 'If you like, change the `Words under the code`, or turn off `Put my seal in the middle`.',
          },
          {
            text: 'For a special batch, such as a craft fair, type a short name in `Name this batch (you can skip this)`.',
          },
          {
            text: 'Point your phone camera at the code on your screen and tap the link that pops up.',
            see: 'The right page of your website opens.',
          },
          {
            text: 'Press the button for what you need. The list below says which.',
            see: 'The file is in your Downloads folder, or the print box opens.',
          },
        ],
      },
      {
        kind: 'table',
        head: ['Button', 'When to use it'],
        rows: [
          ['`Download picture (PNG)`', 'Word, email or your home printer.'],
          ['`Download for printing (SVG)`', 'A print shop, Canva or a label maker.'],
          ['`Print this`', 'Print it now, at the right size.'],
          ['`Copy the link`', 'You only need the web address inside the code.'],
        ],
      },
      { kind: 'h', text: 'Your Google review code' },
      {
        kind: 'p',
        text: 'It needs your Google review link. If the link is in `My business details`, the tool uses it on its own. If not, it asks you to paste it, and `Keep it in My business details` saves it for next time. See [Look after my Google listing](guide:google-listing-upkeep) to find it.',
      },
      {
        kind: 'fold',
        title: 'My Facebook page or My Instagram is grayed out',
        body: [
          {
            kind: 'p',
            text: 'The page is not in your details yet. Press the button under it, add your page in `My business details`, press Publish, then come back.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Why each place gets its own code',
        body: [
          {
            kind: 'p',
            text: 'Each code remembers where you put it. If someone scans it and then asks for a quote, your email says so, for example "QR code on a hang tag or label". That is how you learn which tags and cards bring people in.',
          },
        ],
      },
      { kind: 'seealso', items: ['qr-code-printing', 'cards-and-word-of-mouth', 'is-it-working'] },
    ],
  },
  // Split from qr-codes on 2026-12-19; the sizes are the ones the tool gives (src/lib/qr/placements.ts).
  {
    slug: 'qr-code-printing',
    category: SECTION,
    title: 'Print a QR code so it scans',
    icon: 'link',
    lead: 'How big to make it, and the few things that stop a phone reading it.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    cost: 'Whatever your printer or print shop charges',
    body: [
      { kind: 'h', text: 'How big' },
      {
        kind: 'table',
        head: ['Where it goes', 'How wide, not counting the blank border'],
        rows: [
          ['A hang tag, product label or business card', '0.8 to 1 inch'],
          ['A package insert or thank-you card', '1 to 1.5 inches'],
          ['A flyer, or a sticker on a shipping box', '1.5 to 2 inches'],
          ['A table sign at a craft fair', '2.5 to 3 inches'],
          ['A poster people read from across a room', 'Bigger still'],
        ],
      },
      { kind: 'h', text: 'Print it' },
      {
        kind: 'steps',
        items: [
          {
            text: 'In the print box, choose **100%** or **Actual size**, not "Fit to page".',
            see: 'The code comes out at the size in the list.',
          },
          { text: 'Print one copy and scan it with your phone.', see: 'Your website opens.' },
          { text: 'Then print the rest.' },
        ],
      },
      { kind: 'h', text: 'Four things to keep' },
      {
        kind: 'checklist',
        items: [
          'The blank border around the code.',
          'A dark code on white or cream paper, never light on dark.',
          'Matte paper if you can. Shiny paper can glare.',
          'A square shape. Resize it from a corner.',
        ],
      },
      {
        kind: 'fold',
        title: 'My phone will not read the code',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'Hold the phone a little farther away, in good light, and keep it steady. If it still does nothing, the code is too small or too faded. Print it bigger or darker.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'The print page does not open',
        body: [
          {
            kind: 'p',
            text: 'Your browser blocked it. Press `Download picture (PNG)` and print that instead.',
          },
        ],
      },
      { kind: 'seealso', items: ['qr-codes', 'brand-kit-pictures', 'fairs-and-local-groups'] },
    ],
  },
  // Matched to the built pane on 2026-10-05 (second pass): section titles from SECTIONS in
  // src/sanity/components/BrandKitPane.tsx ("Download everything (one file, <size>)" button,
  // per-logo buttons from COLORWAYS, "Small picture (PNG)", "For printing (SVG)", "Download this
  // picture", "Download to print (PDF)", "Download as a picture (PNG)", "Copy", "Get it free from
  // Google Fonts"); logo names, use-when lines, LOGO_RULES (clear space = the M height, Hoop Seal
  // half an inch minimum, do-not list), KIT_IMAGES names and pixel sizes, PRINT items, fonts and
  // fallbacks from src/lib/brand/brandKit.ts. Font license: OFL per the kit (its own license files).
  // The table sign QR square (SIGN_QR_INCHES) and the sign size in the QR tool were both set to 3
  // inches on 2026-10-05.
  {
    slug: 'brand-kit-anywhere',
    category: SECTION,
    title: 'Use my logo',
    icon: 'brandKit',
    lead: 'Which logo to use where, which button to press, and how to keep it looking right.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    cost: 'Free',
    body: [
      { kind: 'path', items: ['My brand kit'], link: { tool: 'brand-kit' } },
      { kind: 'h', text: 'Which logo' },
      {
        kind: 'table',
        head: ['Logo', 'Use it for'],
        rows: [
          ['`The Hoop Seal, full`', 'Big places: signs, stickers, the top of a flyer.'],
          ['`The Hoop Seal, small version`', 'Small places: tags, stamps, the corner of a photo.'],
          ['`The thread wordmark`', 'Wide places: letterheads, email, banners, invoices.'],
        ],
      },
      { kind: 'h', text: 'Which button' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Find the logo, then the version that matches where it will go: a white background, a dark background, or one color (for a rubber stamp, or to stitch in one thread).',
          },
          {
            text: 'Press the big button for a picture. It works in Facebook, Word, Canva and email.',
            see: 'The file in your Downloads folder.',
          },
          {
            text: 'For a print shop or a sign maker, press `For printing (SVG)` instead. It stays sharp at any size.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'The button at the top downloads the whole kit in one file. Send it to anyone making something for you.',
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Please do not',
        text: 'Stretch it, change its colors, add a shadow or a glow, or put it on a busy photo. Leave space around it, at least as big as the M in MAS, and keep the Hoop Seal at least half an inch wide in print.',
      },
      {
        kind: 'seealso',
        items: ['brand-kit-pictures', 'brand-colors-and-fonts', 'make-profiles-match'],
      },
    ],
  },
  // Split from brand-kit-anywhere on 2026-12-19; sizes from src/lib/brand/brandKit.ts.
  {
    slug: 'brand-kit-pictures',
    category: SECTION,
    title: 'Ready-made pictures and things to print',
    icon: 'image',
    lead: 'Pictures already the right size for Facebook, Instagram, Pinterest and Google, and a table sign for fairs.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes each',
    cost: 'Free',
    body: [
      { kind: 'path', items: ['My brand kit'], link: { tool: 'brand-kit' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open `My brand kit` and go to `Pictures for social media`.' },
          {
            text: 'Press `Download this picture` under the one you need.',
            see: 'The file in your Downloads folder.',
          },
          { text: 'Upload it where the website or app asks for a picture.' },
        ],
      },
      {
        kind: 'table',
        head: ['Picture', 'Where it goes'],
        rows: [
          [
            '`Profile picture (dark)`',
            'Facebook, Instagram and Pinterest. Use the same one everywhere.',
          ],
          ['`Facebook cover photo`', 'The top of your Facebook Page.'],
          ['Instagram highlight covers', 'The circles under your Instagram bio.'],
          ['Pinterest board covers', 'One for each board.'],
          [
            '`Google Business Profile logo` and `Google Business Profile cover photo`',
            'Your Google listing.',
          ],
          ['`Logo for my email signature`', 'The end of your emails.'],
        ],
      },
      { kind: 'h', text: 'Ready to print' },
      {
        kind: 'bullets',
        items: [
          '`Table sign for a craft fair (US Letter paper)` has an empty square for a QR code. Print the sign, then stick a code in the square.',
          '`My brand on one page` has your logos, colors and fonts on one sheet, to hand to a printer or a sign maker.',
        ],
      },
      { kind: 'p', text: 'Press `Download to print (PDF)` under either one.' },
      {
        kind: 'fold',
        title: 'Add the logo to my Gmail signature',
        body: [
          {
            kind: 'steps',
            items: [
              { text: 'In Gmail, open **Settings**, then **See all settings**.' },
              { text: 'Find **Signature** and press the picture button.' },
              { text: 'Pick the logo file, and choose the **Small** size.' },
              { text: 'Save the changes at the bottom of the page.' },
            ],
          },
        ],
      },
      {
        kind: 'seealso',
        items: ['make-profiles-match', 'qr-code-printing', 'fairs-and-local-groups'],
      },
    ],
  },
  // Split from brand-kit-anywhere on 2026-12-19; font license (OFL) per the kit's own license files.
  {
    slug: 'brand-colors-and-fonts',
    category: SECTION,
    title: 'Use my colors and fonts',
    icon: 'brandKit',
    lead: 'So a flyer or a post looks like your website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    cost: 'Free',
    body: [
      { kind: 'path', items: ['My brand kit'], link: { tool: 'brand-kit' } },
      { kind: 'h', text: 'Colors' },
      {
        kind: 'steps',
        items: [
          { text: 'Open `My brand kit` and go to `My colors`.' },
          {
            text: 'Press `Copy` beside the color you want.',
            see: 'It says Copied. You now have its color code, which starts with #.',
          },
          { text: 'Paste it into the color box in Canva, Word or anywhere else.' },
        ],
      },
      {
        kind: 'callout',
        tone: 'note',
        title: 'If a print shop asks for CMYK numbers',
        text: 'They are in the kit too. They are close, not exact, so ask for a test print if the color matters.',
      },
      { kind: 'h', text: 'Fonts' },
      {
        kind: 'table',
        head: ['Font', 'Use it for', 'If you do not have it'],
        rows: [
          ['Fraunces', 'Headings. Keep it regular, not bold.', 'Georgia'],
          ['Mulish', 'Everyday words, prices and captions.', 'Arial'],
          ['Petemoss', 'Monograms, or one special word.', 'Leave it out'],
        ],
      },
      {
        kind: 'p',
        text: 'Download them under `My fonts`. The kit shows how to add a font on Windows, a Mac, an iPhone and in Canva. All three are free to use.',
      },
      { kind: 'h', text: 'Words' },
      {
        kind: 'p',
        text: '`How I sound` has your business in one sentence and three example posts, to keep a flyer sounding like you.',
      },
      { kind: 'seealso', items: ['brand-kit-anywhere', 'make-profiles-match'] },
    ],
  },
];
