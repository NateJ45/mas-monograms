// Safe to edit by hand
// Site Guide, section "Get found": social, and local and word of mouth. The rest of the section is
// getFoundMaps.ts. How to write one: docs/agent/studio-guides.md.
import type { Guide, GuideBlock } from './content.ts';

const SECTION = 'Get found';
const SOCIAL = 'Social';
const LOCAL = 'Local and word of mouth';
// The day the outside websites' own help pages were last read. Change it only after reading them again.
const CHECKED = '2026-10-05';

/** The same fold-out on each "make an account" guide: these websites redraw their screens often. */
const screensChange: GuideBlock = {
  kind: 'fold',
  title: 'My screen looks different from this',
  body: [
    {
      kind: 'p',
      text: 'These websites change often. Look for the words closest to the step. If anything asks you to pay, stop and ask Nathan: all of this is free.',
    },
  ],
};

export const getFoundSocialGuides: Guide[] = [
  // All words built 2026-10-05 from the live site copy only: siteSettings.tagline "Hand-stitched
  // monograms and embroidery, made locally in St. Matthews, SC."; aboutPage heroSubhead ("one-woman
  // home embroidery studio"), story ("every order comes directly to me"), ctaSubhead ("I’ll reply
  // within 1 business day"); homePage heroSubhead (items list) and makerFacts ("You approve the
  // price before I stitch"). Bring Your Own Item is a real category page. No invented years or
  // awards. If the reply promise changes on the site, change it here. Picture names and sizes from
  // src/lib/brand/brandKit.ts KIT_IMAGES, checked 2026-10-05; Profile picture (dark) is what the kit
  // recommends for Facebook, Instagram and Pinterest.
  {
    slug: 'make-profiles-match',
    category: SECTION,
    group: SOCIAL,
    title: 'Make my profiles match',
    icon: 'text',
    lead: 'The same logo, words and link everywhere, so people know it is you. The words are here to copy.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 10 minutes per profile',
    cost: 'Free',
    body: [
      { kind: 'h', text: 'Words to copy' },
      {
        kind: 'copy',
        label: 'One sentence, for short boxes',
        text: 'Hand-stitched monograms and embroidery, made locally in St. Matthews, SC.',
      },
      {
        kind: 'copy',
        label: 'A short "About me", for Google, Facebook and Nextdoor',
        text: 'MAS Monograms is a one-woman home embroidery studio in St. Matthews, SC. I am Mary Ann, and I stitch every order myself: monograms and names on towels, totes, hats, sweatshirts, baby gifts and more. You can bring your own item, too. Ask for a free quote and I will reply within 1 business day. You approve the price before I stitch.',
      },
      {
        kind: 'copy',
        label: 'For your Instagram bio',
        text: 'Hand-stitched monograms by Mary Ann\nSt. Matthews, SC\nFree quotes below',
      },
      {
        kind: 'copy',
        label: 'Your link, for every profile',
        text: 'https://mas-monograms.com/request-a-quote/',
      },
      { kind: 'h', text: 'Your name, phone and email' },
      {
        kind: 'p',
        text: 'Type these the same way every time. Google compares your listings, and trusts them more when they match. Leave the street out, since you work from home.',
      },
      {
        kind: 'copy',
        label: 'Your details',
        text: 'MAS Monograms\n(803) 707-8576\nmastone37@gmail.com\nSt. Matthews, SC\nhttps://mas-monograms.com',
      },
      { kind: 'h', text: 'Which picture goes where' },
      { kind: 'path', items: ['My brand kit'], link: { tool: 'brand-kit' } },
      {
        kind: 'table',
        head: ['Where', 'Picture in your brand kit'],
        rows: [
          ['Facebook, Instagram and Pinterest profile', 'Profile picture (dark)'],
          ['Top of your Facebook Page', 'Facebook cover photo'],
          ['Google', 'Google Business Profile logo, and cover photo'],
          ['Instagram highlights', 'Instagram highlight covers'],
          ['Pinterest boards', 'Pinterest board covers'],
          ['Your email signature', 'Logo for my email signature'],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'If a detail changes',
        text: 'Change it on your website first, then on each profile. The one sentence also shows at the foot of your website: `Your one-line description` in `My business details`.',
      },
      {
        kind: 'seealso',
        items: ['brand-kit-anywhere', 'business-details', 'facebook-page', 'instagram-account'],
      },
    ],
  },
  // Checked 2026-10-05 against Meta Business Help Center: "Create a Facebook Page for your business"
  // (facebook.com/business/help/473994396650734), "Set up your Facebook business Page"
  // (/1968057156746246), "What to know before you create a Page" (/366099230478737): Pages are free
  // and separate from the personal profile. facebook.com/pages/create returns 200. Category names
  // are not listed in help: the step says "closest one". Site side verified in repo:
  // siteSettings.socialLinks (title "Your Facebook, Instagram and other pages", platforms
  // Facebook/Instagram/Pinterest/TikTok/YouTube/Nextdoor/Other; Nextdoor added and TikTok, YouTube
  // and Nextdoor given their own footer icons in the Get found site pass, rechecked 2026-10-05),
  // Footer.astro draws them when showFooterSocials is not switched off (unset means on), and
  // schemas.ts puts them in the LocalBusiness sameAs. Live data on 2026-10-05: socialLinks empty.
  // Brand kit picture names and sizes from src/lib/brand/brandKit.ts KIT_IMAGES (profile pictures
  // 1080, Facebook cover 1640x624, smaller 820x312), checked 2026-10-05. Example captions use only
  // facts from the live site copy (About page, home maker facts, Bring Your Own Item).
  {
    slug: 'facebook-page',
    category: SECTION,
    group: SOCIAL,
    title: 'Make a Facebook Page for my business',
    icon: 'people',
    lead: 'A free page for the business, separate from your own Facebook.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 30 minutes',
    cost: 'Free',
    ready: [
      'Your own Facebook sign-in. The Page is made from it, but stays separate.',
      'From `My brand kit`: the dark profile picture and the Facebook cover photo.',
    ],
    body: [
      {
        kind: 'p',
        text: 'Your **profile** is you. A **Page** is the business. People who follow the Page do not see your own posts.',
      },
      {
        kind: 'path',
        items: ['Facebook', 'Create a Page'],
        link: { url: 'https://www.facebook.com/pages/create' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'For the Page name, type **MAS Monograms**.' },
          {
            text: 'For the category, type **Embroidery** and pick the closest one Facebook offers.',
          },
          {
            text: 'For the bio, paste your one sentence from [Make my profiles match](guide:make-profiles-match).',
          },
          {
            text: 'Press `Create Page`.',
            see: 'Facebook asks for more details.',
          },
          {
            text: 'Add your quote page as the website, then your phone and email. For the address, leave the street out.',
          },
          {
            text: 'Add the profile picture and the cover photo.',
            see: 'Your logo in the circle and the cover across the top.',
          },
          {
            text: 'Add a button if Facebook offers one, such as `Send message`, or `Learn more` pointing to your quote page.',
          },
        ],
      },
      screensChange,
      { kind: 'h', text: 'Add the Page to your website' },
      {
        kind: 'path',
        items: ['My business details'],
        link: { doc: 'siteSettings', field: 'socialLinks' },
      },
      {
        kind: 'steps',
        items: [
          { text: 'On your new Page, copy the web address from the top of your browser.' },
          {
            text: 'In `My business details`, find `Your Facebook, Instagram and other pages` and press the button to add one.',
          },
          { text: 'Pick **Facebook** and paste the address.' },
          {
            text: 'Press `Publish`.',
            see: 'In about 2 to 3 minutes a small Facebook button shows at the foot of your website.',
          },
        ],
      },
      { kind: 'seealso', items: ['facebook-posts', 'instagram-account', 'staying-safe'] },
    ],
  },
  // Split from facebook-page on 2026-12-19; the same sources and dates apply.
  {
    slug: 'facebook-posts',
    category: SECTION,
    group: SOCIAL,
    title: 'What to post on Facebook',
    icon: 'people',
    lead: 'One or two posts a week is plenty: a photo of real work and two short sentences.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes each',
    cost: 'Free',
    body: [
      { kind: 'h', text: 'Posts to copy and change' },
      {
        kind: 'copy',
        label: 'Something you finished',
        text: 'A set of hand towels for a new kitchen, stitched this week in navy. If you have a gift coming up, I would love to help. Ask me for a free quote, the link is on my page.',
      },
      {
        kind: 'copy',
        label: 'A close-up',
        text: 'Close-up of a baby blanket I finished today. Every stitch done right here in St. Matthews.',
      },
      {
        kind: 'copy',
        label: 'A question people ask',
        text: 'Not sure which font to pick? Just ask. That is my favorite kind of conversation.',
      },
      {
        kind: 'copy',
        label: 'Bring your own item',
        text: 'Bring your own item and I will tell you if it can be stitched. No charge to ask.',
      },
      { kind: 'h', text: 'Make each one true' },
      {
        kind: 'bullets',
        items: [
          'Change the words to fit the photo you are posting.',
          'Use your own photos of real work.',
          'Never write a number of years, an award or a customer name unless it is true and you have asked.',
        ],
      },
      {
        kind: 'p',
        text: 'Answer every comment and message, even with a short thank you. It helps more people see your posts.',
      },
      { kind: 'seealso', items: ['photos-that-sell', 'instagram-posts', 'simple-online-ads'] },
    ],
  },
  // Checked 2026-10-05: Instagram Help "Set up a professional Instagram account"
  // (help.instagram.com/502981923235522): profile > More > Settings and activity > For professionals
  // > Account type and tools > Switch to professional account; Business is "best for retailers,
  // local businesses, brands, organizations and service providers". "Connect or disconnect your
  // professional Instagram account and a Facebook Page" (help.instagram.com/570895513091465):
  // connection offered on switching, enables cross-posting and shared insights. Hashtag count of
  // three to five is a recommended default, not a platform rule. Account names are suggestions;
  // availability unknown. Brand kit names from src/lib/brand/brandKit.ts (Profile picture (dark),
  // Instagram highlight cover: Towels/Totes/Baby/Hats/Custom at 1080x1920 with the kit how-to: Edit
  // highlight > Edit cover how-to), checked 2026-10-05.
  {
    slug: 'instagram-account',
    category: SECTION,
    group: SOCIAL,
    title: 'Make an Instagram account for my business',
    icon: 'image',
    lead: 'Instagram is a phone app built around photos, which suits your work.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 30 minutes',
    cost: 'Free',
    ready: [
      'The Instagram app on your phone.',
      'Your Facebook Page, made first, so you can connect them.',
      'From `My brand kit`: the dark profile picture.',
      'Six to nine photos of your work, so your profile does not look empty.',
    ],
    body: [
      { kind: 'h', text: 'Make the account' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Open Instagram and make a new account. For the name, try **masmonograms**. If it is taken, try **mas.monograms**.',
            see: 'Your new, empty profile.',
          },
          {
            text: 'Tap your picture at the bottom right, then the three lines at the top right.',
            see: 'Settings and activity.',
          },
          {
            text: 'Under **For professionals**, tap `Account type and tools`, then `Switch to professional account`.',
          },
          { text: 'Choose **Business**, and a category close to embroidery.' },
          {
            text: 'When Instagram asks to connect a Facebook Page, choose your MAS Monograms Page.',
            see: 'The two are linked.',
          },
        ],
      },
      { kind: 'h', text: 'Fill in your profile' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Tap `Edit profile`. Add the dark profile picture, the same one as on Facebook.',
          },
          {
            text: 'Paste your bio and your link. Both are in [Make my profiles match](guide:make-profiles-match).',
          },
          {
            text: 'Post six to nine photos of your best work over the first week.',
            see: 'A grid of your work on your profile.',
          },
          {
            text: 'In `My business details`, under `Your Facebook, Instagram and other pages`, add a row, pick **Instagram**, paste your address and press `Publish`.',
            see: 'A small Instagram button at the foot of your website.',
          },
        ],
      },
      screensChange,
      {
        kind: 'fold',
        title: 'The Facebook Page will not connect',
        body: [
          {
            kind: 'p',
            text: 'Skip it. Your Instagram works on its own, and Nathan can help connect them later.',
          },
        ],
      },
      { kind: 'seealso', items: ['instagram-posts', 'make-profiles-match', 'facebook-page'] },
    ],
  },
  // Split from instagram-account on 2026-12-19; the same sources and dates apply.
  {
    slug: 'instagram-posts',
    category: SECTION,
    group: SOCIAL,
    title: 'What to post on Instagram',
    icon: 'image',
    lead: 'Twice a week: one finished piece and one close-up of the stitching.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes each',
    cost: 'Free',
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Pick a bright, sharp photo.' },
          {
            text: 'Write a sentence or two in your own words. End with "Free quotes: link in my bio."',
          },
          { text: 'Add three to five hashtags at the end.' },
          {
            text: 'Turn on sharing to Facebook, if you see it, then post.',
            see: 'The same post on both.',
          },
        ],
      },
      {
        kind: 'copy',
        label: 'Hashtags to pick from',
        text: '#monogram #embroidery #personalizedgifts #stmatthewssc #southcarolinamade',
      },
      {
        kind: 'p',
        text: 'A **hashtag** is a word with # in front. People who search for that word can find your post.',
      },
      {
        kind: 'fold',
        title: 'Why "link in my bio"?',
        body: [
          {
            kind: 'p',
            text: 'Links inside Instagram posts cannot be tapped. The one link on your profile can, so that is where you send people.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Put your best posts in highlights',
        body: [
          {
            kind: 'p',
            text: 'Highlights are the circles under your bio. Group your posts, for example Towels, Totes, Baby, Hats and Custom. Your brand kit has a matching cover for each.',
          },
          {
            kind: 'p',
            text: 'To set a cover, press and hold the circle on your profile, choose `Edit highlight`, then `Edit cover`, and pick the picture.',
          },
        ],
      },
      { kind: 'seealso', items: ['photos-that-sell', 'facebook-posts', 'brand-kit-pictures'] },
    ],
  },
  // Checked 2026-10-05 against Pinterest Help: "Get a business account"
  // (help.pinterest.com/en/business/article/get-a-business-account): pinterest.com > Sign up >
  // Create a business account, email, password, age, profile and business info, whether to run ads;
  // free. "Claim your website" (help.pinterest.com/en/business/article/claim-your-website): four
  // ways: Google Merchant Center, a meta tag, an uploaded file, or a DNS TXT record. Nathan can add
  // the TXT record in Cloudflare DNS (no site code change). Footer.astro has a Pinterest icon. Board
  // names match the brand kit board covers (HIGHLIGHTS in src/lib/brand/brandKit.ts: Towels, Totes,
  // Baby, Hats, Custom, plus plain; 600x600), checked 2026-10-05.
  {
    slug: 'pinterest-account',
    category: SECTION,
    group: SOCIAL,
    title: 'Make a Pinterest account for my business',
    icon: 'place',
    lead: 'People collect gift ideas on Pinterest, and each photo you pin can link to your website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 30 minutes',
    cost: 'Free',
    ready: [
      'An email address.',
      'Ten or so photos of your work.',
      'From `My brand kit`: the dark profile picture and the Pinterest board covers.',
    ],
    body: [
      {
        kind: 'p',
        text: 'A **pin** is a photo saved with a link. A **board** is a collection of pins, like a folder.',
      },
      {
        kind: 'path',
        items: ['Pinterest for business'],
        link: { url: 'https://business.pinterest.com' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Choose `Create a business account` (or `Sign up`). Type your email, a new password and your age.',
          },
          {
            text: 'Type MAS Monograms and your website. If it asks about running ads, say **not now**.',
            see: 'Your new profile.',
          },
          { text: 'Add the dark profile picture, and paste your one sentence.' },
          { text: 'Make five boards: **Towels**, **Totes**, **Baby**, **Hats** and **Custom**.' },
          {
            text: 'Press `Create` and make your first pin: a photo, a title such as "Navy monogrammed hand towels", a sentence and the link to the matching page on your website.',
            see: 'Your pin on the board. Tap it to check it opens the right page.',
          },
          {
            text: 'Give each board its cover: pin the matching picture from your brand kit to it, then choose it as the board cover.',
          },
          {
            text: 'In `My business details`, under `Your Facebook, Instagram and other pages`, add a row for **Pinterest** and press `Publish`.',
          },
        ],
      },
      screensChange,
      {
        kind: 'fold',
        title: 'Pinterest asks me to claim my website',
        body: [
          {
            kind: 'p',
            text: 'That proves the website is yours. It needs a small step on the website side, so ask Nathan. It takes him a few minutes.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'Pinterest is a nice extra, not a must. If it gets fiddly, carry on with Google and Facebook.',
      },
      { kind: 'seealso', items: ['photos-that-sell', 'make-profiles-match', 'brand-kit-pictures'] },
    ],
  },
  // Checked 2026-10-05: Google Business Profile Help "Tips to get more reviews"
  // (support.google.com/business/answer/3474122): incentives for reviews are "strictly prohibited";
  // reminding customers is fine; review link from answer/16816815. Site facts: there is no
  // newsletter or email signup anywhere in the site (searched src 2026-10-05), so the guide says so.
  // Quote form referral options live (rechecked 2026-10-05 after the Get found site pass): Facebook,
  // Instagram, Google search, Word of mouth / referral, Returning customer, Local event or market,
  // Pinterest, Nextdoor, Google Maps, A QR code on a tag or card, Other. Site review link:
  // src/lib/review-link.ts (fallback words "Leave a review", from siteSettings.reviewLinkLabel
  // "Words on your review link"), drawn by Footer.astro and src/pages/thank-you.astro when
  // googleReviewUrl is set. QR tool id qr-codes confirmed in sanity.config.ts; review link box
  // siteSettings.googleReviewUrl (title "Your Google review link") added by Phase E.
  {
    slug: 'reviews-and-word-of-mouth',
    category: SECTION,
    group: LOCAL,
    title: 'Ask for a Google review',
    icon: 'value',
    lead: 'Happy customers are your best sign. Ask on the day they thank you.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes per customer',
    cost: 'Free',
    ready: ['Your review link. See [Look after my Google listing](guide:google-listing-upkeep).'],
    body: [
      {
        kind: 'steps',
        items: [
          { text: 'Copy one of the messages below into a text or an email.' },
          { text: 'Put your review link at the end.' },
          { text: 'Send it the same day the customer thanks you.' },
        ],
      },
      {
        kind: 'copy',
        label: 'A simple one',
        text: 'Thank you so much for your order! If you have a minute, a short Google review would mean a lot to a small home studio like mine. Here is the link:',
      },
      {
        kind: 'copy',
        label: 'Asking for a photo too',
        text: 'I am so glad you love it. Would you be willing to share a photo of it in use? And if you have a moment, a Google review helps other people find me:',
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: "Google's rule",
        text: 'Never offer a discount or a gift for a review, and never write one yourself or ask family to pretend. Google can remove your reviews, or your listing.',
      },
      { kind: 'h', text: 'Answer every review' },
      {
        kind: 'bullets',
        items: [
          'A kind one: a short reply, such as "Thank you, Sarah! It was a joy to stitch."',
          'An unhappy one: stay calm, thank them, and offer to sort it out by phone. Other people read your reply more than the complaint.',
        ],
      },
      { kind: 'seealso', items: ['google-listing-upkeep', 'cards-and-word-of-mouth', 'qr-codes'] },
    ],
  },
  // Split from reviews-and-word-of-mouth on 2026-12-19; the same sources and dates apply.
  {
    slug: 'cards-and-word-of-mouth',
    category: SECTION,
    group: LOCAL,
    title: 'Cards, and words to describe what I do',
    icon: 'value',
    lead: 'A card in every order brings people back, and gives them something to pass on.',
    diy: 'self',
    checked: CHECKED,
    cost: 'Free, apart from printing the cards',
    body: [
      { kind: 'h', text: 'Three cards worth having' },
      {
        kind: 'table',
        head: ['Card', 'What goes on it'],
        rows: [
          [
            'Thank-you card, in every order',
            'A short handwritten note, and a QR code to your review link.',
          ],
          [
            'Card to pass on',
            '"Loved your monogram? Pass this card to a friend." with a QR code to your quote page.',
          ],
          ['Business card', 'Your website and phone.'],
        ],
      },
      { kind: 'path', items: ['Make a QR code'], link: { tool: 'qr-codes' } },
      { kind: 'h', text: 'When someone asks what you do' },
      {
        kind: 'copy',
        text: 'I am Mary Ann. I run MAS Monograms, a one-woman embroidery studio from my home in St. Matthews. I stitch monograms and names on towels, totes, hats, baby gifts and more. You can ask me for a free quote at mas-monograms.com.',
      },
      {
        kind: 'fold',
        title: 'What about an email newsletter?',
        body: [
          {
            kind: 'p',
            text: 'Your website does not collect email addresses for one today. For now, follow up with people one by one, and let Facebook and Instagram be your newsletter. If you want one later, ask Nathan.',
          },
        ],
      },
      { kind: 'seealso', items: ['qr-codes', 'reviews-and-word-of-mouth', 'brand-kit-pictures'] },
    ],
  },
  // Checked 2026-10-05: Nextdoor business (business.nextdoor.com, help.nextdoor.com "Promoting a
  // business or service on Nextdoor" and the Nextdoor business guide): free Business Page, claim via
  // "Claim your free Business Page", professional business vs neighbor for hire, casual home
  // services may need official business documents to post to the neighborhood feed, free pages can
  // post twice a month (the guide says "a couple of times" to avoid quoting a number that changes).
  // Etsy (help.etsy.com "Etsy Fee Basics"): US listing fee $0.20, transaction fee 6.5%, processing
  // 3% + $0.25; deliberately NOT quoted to Mary Ann. Contact facts from live siteSettings on
  // 2026-10-05: phone (803) 707-8576, email mastone37@gmail.com, address city St. Matthews / SC, no
  // street. Chamber names are general; specific chamber fees not researched.
  {
    slug: 'local-free-places',
    category: SECTION,
    group: LOCAL,
    title: 'Claim a free Nextdoor page, and other listings',
    icon: 'testimonial',
    lead: 'Nextdoor reaches your neighbors. A few other lists are free too.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes',
    cost: 'Free',
    ready: [
      'Your details and "About me". See [Make my profiles match](guide:make-profiles-match).',
    ],
    body: [
      {
        kind: 'path',
        items: ['Nextdoor for business'],
        link: { url: 'https://business.nextdoor.com' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Look for `Claim your free Business Page`, and connect it to your own Nextdoor account if you have one.',
          },
          { text: 'Add your name, phone, website, photos and the short "About me".' },
          {
            text: 'Post an introduction with a photo: who you are, what you stitch, and how to ask for a quote.',
            see: 'Your post among your neighbors\u2019. A free page can post a couple of times a month.',
          },
          {
            text: 'In `My business details`, under `Your Facebook, Instagram and other pages`, add a row for **Nextdoor** and press `Publish`.',
            see: 'A Nextdoor button at the foot of your website.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Nextdoor asks for a business paper',
        body: [
          {
            kind: 'p',
            text: 'It does for some home businesses, before you can post to neighbors. Check with Nathan.',
          },
        ],
      },
      { kind: 'h', text: 'Other lists' },
      {
        kind: 'p',
        text: 'Yelp and Yellow Pages may list you. A free listing is fine if you want it. Use exactly the same name, phone and email, and never pay for one.',
      },
      {
        kind: 'fold',
        title: 'Should I sell on Etsy?',
        body: [
          {
            kind: 'p',
            text: 'Only if you want to. It brings shoppers, but takes a fee on every listing and sale, and orders go through Etsy instead of your quote form. Check the current fees on Etsy and talk to Nathan first.',
          },
        ],
      },
      { kind: 'seealso', items: ['fairs-and-local-groups', 'make-profiles-match', 'staying-safe'] },
    ],
  },
  // Split from local-free-places on 2026-12-19; the same sources and dates apply.
  {
    slug: 'fairs-and-local-groups',
    category: SECTION,
    group: LOCAL,
    title: 'Fairs, markets and local groups',
    icon: 'testimonial',
    lead: 'The places near you where people ask "does anyone know who does monogramming?"',
    diy: 'self',
    checked: CHECKED,
    cost: 'Groups are free. A craft fair table or a chamber of commerce costs money: ask first.',
    body: [
      { kind: 'h', text: 'Local Facebook groups' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Search Facebook groups for **St. Matthews**, **Calhoun County**, **Orangeburg** and **Columbia SC buy local**.',
          },
          {
            text: 'Join two or three, and read the rules first. Many allow business posts only on a certain day.',
          },
          { text: 'Post as yourself, with a photo.' },
          { text: 'Answer when someone asks for monogramming. That is your best moment.' },
        ],
      },
      {
        kind: 'copy',
        label: 'Words for your first post',
        text: 'I am Mary Ann, and I stitch monograms from my home in St. Matthews. Happy to help with gifts.',
      },
      { kind: 'h', text: 'Fairs and markets' },
      {
        kind: 'p',
        text: 'Church bazaars, school fairs, holiday markets and farmers markets all show your work in person. Bring:',
      },
      {
        kind: 'checklist',
        items: [
          'Finished pieces people can touch.',
          'The table sign from `My brand kit`, with a QR code on it.',
          'Cards with a QR code to your quote page.',
        ],
      },
      { kind: 'h', text: 'Chambers of commerce' },
      {
        kind: 'p',
        text: 'The Calhoun County, Orangeburg County and Columbia chambers list local businesses. Joining usually costs a yearly fee, so ask what is included before you pay.',
      },
      { kind: 'seealso', items: ['qr-codes', 'brand-kit-pictures', 'local-free-places'] },
    ],
  },
  // Checked 2026-10-05 against Meta Business Help Center: "How to boost a post"
  // (facebook.com/business/help/347839548598012): Boost Post button, budget, duration, audience;
  // "Stop boosting a Page post" and "Pause or resume boosted posts" (/842035602492104,
  // /2277978382474188): Ad Center > All ads > Pause ad; "Delete automatically boosted posts"
  // (/2092161711083168) shows the automatic boosting feature exists; Ads pricing
  // (facebook.com/business/ads/pricing): "start with at least $5 for your budget and choose a
  // duration over six days", daily budgets may be exceeded by up to 75% on a day and average out
  // over the week, lifetime budgets stay within the limit, "You can cancel or pause your ad at any
  // time". The $5 / six days line is quoted to Mary Ann as Facebook’s suggestion; re-check it. Goal
  // names vary, so the step describes the intent. Quote form referral options checked live
  // 2026-10-05.
  {
    slug: 'simple-online-ads',
    category: SECTION,
    group: LOCAL,
    title: 'Try a small ad on Facebook',
    icon: 'notice',
    lead: 'After 60 days of the free things, and only with money you could lose. Start by showing one good post to more people.',
    diy: 'ask',
    checked: CHECKED,
    takes: 'About 20 minutes',
    cost: 'Exactly what you choose to spend',
    ready: [
      'Your Facebook Page, with a few weeks of posts.',
      'The free steps done for about 60 days.',
      'A bank card. You type it in yourself, on Facebook only.',
      'A total amount you are comfortable losing completely.',
    ],
    body: [
      {
        kind: 'callout',
        tone: 'careful',
        title: 'An ad can bring nothing',
        text: 'It can run and bring no orders. That is normal, and nobody can promise results. Talk to Nathan before your first one.',
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'On your Facebook Page, find a recent photo post that people liked, and press `Boost post`.',
            see: 'Boxes for the goal, the audience, the money and the days.',
          },
          {
            text: 'For the goal, choose more people on your website, and use your quote page as the link.',
          },
          {
            text: 'For the audience, pick St. Matthews and the area around it, adults, and interests such as **gifts** or **embroidery**.',
          },
          {
            text: 'For the money, choose a **total** amount (Facebook may call it a lifetime budget) and about a week. Facebook suggests at least $5 and at least six days.',
            see: 'The most you will be charged.',
          },
          {
            text: 'Read the summary, then press `Boost`. Nothing is charged until you do.',
            see: 'Facebook checks the ad first. This can take a little while.',
          },
        ],
      },
      { kind: 'h', text: 'Stop an ad' },
      {
        kind: 'steps',
        items: [
          { text: 'On your Facebook Page, open `Ad Center` from the menu on the left.' },
          { text: 'Open the menu next to the ad and press `Pause ad`.' },
          {
            text: 'Check that it says paused.',
            see: 'The spending stops. You pay only for what already ran.',
          },
        ],
      },
      { kind: 'h', text: 'Did it work?' },
      {
        kind: 'p',
        text: 'Count the quote requests that week, and look at what people picked for "How did you hear about MAS Monograms?". Facebook also shows **reach** (how many people saw it) and **link clicks** (how many went to your website).',
      },
      {
        kind: 'fold',
        title: 'Why a total, and not an amount each day?',
        body: [
          {
            kind: 'p',
            text: 'Facebook can go over a daily amount on some days. A total keeps the whole spend inside your limit.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Facebook offers to boost posts automatically',
        body: [{ kind: 'p', text: 'Say no. You want to choose each ad yourself.' }],
      },
      {
        kind: 'fold',
        title: 'What about Google ads?',
        body: [
          {
            kind: 'p',
            text: 'Not yet. For a small home studio they are harder to set up well and easy to overspend on. Talk to Nathan first.',
          },
        ],
      },
      { kind: 'seealso', items: ['facebook-posts', 'is-it-working', 'get-found-60-day-plan'] },
    ],
  },
  // Checked 2026-10-05: Google Business Profile Help "Help protect your Google Business Profile"
  // (support.google.com/business/answer/14509283): "Google doesn’t charge for this service", never
  // asks for OTP or PIN, never tries to convince you to pay to maintain a profile incl. verification
  // or reinstatement; support.google.com/business/answer/7091: "There’s no way to request or pay for
  // a better local ranking on Google". The Facebook line is general advice, not a Meta quote.
  {
    slug: 'staying-safe',
    category: SECTION,
    group: LOCAL,
    title: 'Calls and offers to ignore',
    icon: 'checkup',
    lead: 'Once your business is listed, people will call and email to sell you things. Here is how to tell what is real.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Always a scam' },
      {
        kind: 'table',
        head: ['They say', 'The truth'],
        rows: [
          [
            '"Google will remove your listing unless you pay"',
            'Google does not charge for a listing, or to keep or verify one.',
          ],
          [
            '"Read me the code we just sent you"',
            'A code is only for you to type in yourself. Never read it out.',
          ],
          [
            '"We can make you number one on Google"',
            'Google says nobody can pay for a better place on its map.',
          ],
          [
            '"Your Facebook Page will be deleted, click here"',
            'Real warnings show inside Facebook itself.',
          ],
        ],
      },
      { kind: 'h', text: 'What to do' },
      {
        kind: 'steps',
        items: [
          { text: 'Hang up, or delete the email. Do not press a link in it or call it back.' },
          {
            text: 'If you are worried, open Google or Facebook yourself and look, or ask Nathan.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Your passwords are yours',
        text: 'Never give one to anyone, not even someone helping you. If Nathan needs to help with an account, he can be added to it with his own sign-in.',
      },
      { kind: 'seealso', items: ['google-business-profile', 'before-asking'] },
    ],
  },
];
