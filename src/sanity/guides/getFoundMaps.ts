// Safe to edit by hand
// Site Guide, section "Get found": the plan, and maps and search. The rest of the section is
// getFoundSocial.ts. How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Get found';
const PLAN = 'The plan';
const MAPS = 'Maps and search';
// The day the outside websites' own help pages were last read. Change it only after reading them again.
const CHECKED = '2026-10-05';

export const getFoundMapsGuides: Guide[] = [
  // Facts checked 2026-10-05: the new site went live 2026-09-04 (vault note mas-monograms.md,
  // cutover discovered by studio-status). Quote page path /request-a-quote exists in src/pages. No
  // numbers or results are promised on purpose.
  {
    slug: 'get-found-start',
    category: SECTION,
    group: PLAN,
    title: 'How people find me, and the plan',
    icon: 'place',
    lead: 'A website needs signs pointing to it. Put up the free ones first, one at a time.',
    diy: 'self',
    checked: CHECKED,
    cost: 'Free',
    body: [
      {
        kind: 'p',
        text: 'A website is like a shop on a street that nobody walks down. People only come once there are **signs** pointing to it. Your signs are free listings on Google, Facebook and Instagram, and customers who tell their friends.',
      },
      { kind: 'h', text: 'What to do first' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Read [The 60-day plan](guide:get-found-60-day-plan).',
            see: 'A list of what to do, week by week.',
          },
          {
            text: '[Set up your free Google listing](guide:google-business-profile), with Nathan on a call if you like.',
            see: 'You show on Google Search and Google Maps once Google has checked it.',
          },
          {
            text: '[Ask three happy customers for a Google review](guide:reviews-and-word-of-mouth).',
            see: 'Stars start to show next to your name.',
          },
        ],
      },
      { kind: 'h', text: 'Four rules' },
      {
        kind: 'bullets',
        items: [
          '**Free first.** Do the free things for about 60 days before you spend any money on ads.',
          '**One thing at a time.** Each guide is one job. Finish it, then rest.',
          '**A little, often.** Fifteen minutes a week does more than one big day.',
          '**Your best link is your quote page.** Use it everywhere you are asked for a website. It is where people ask you for a price.',
        ],
      },
      {
        kind: 'fold',
        title: 'Why was the website so quiet at first?',
        body: [
          {
            kind: 'p',
            text: 'The new website went live in September 2026 with no signs pointing to it yet. It is not that people saw it and did not like it. Almost nobody knew it was there.',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Give it time',
        text: 'Nobody can promise how many customers will come or how fast. Listings take days or weeks to start showing. That is normal.',
      },
      {
        kind: 'seealso',
        items: ['get-found-60-day-plan', 'google-business-profile', 'reviews-and-word-of-mouth'],
      },
    ],
  },
  // Plan written 2026-10-05 as a recommended default (free first for 60 days, per the studio
  // direction spec). No platform facts beyond the other guides.
  {
    slug: 'get-found-60-day-plan',
    category: SECTION,
    group: PLAN,
    title: 'The 60-day plan',
    icon: 'event',
    lead: 'What to set up in your first two months, in order, and what to keep doing after.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes a week',
    cost: 'Free',
    body: [
      { kind: 'h', text: 'Weeks 1 and 2: the big free signs' },
      {
        kind: 'checklist',
        items: [
          '[Set up your Google listing](guide:google-business-profile). This is the most important one.',
          '[Make a Facebook Page](guide:facebook-page).',
          '[Make an Instagram account](guide:instagram-account) and connect it to the Facebook Page.',
          'Add both addresses to your website, so the buttons show at the foot of every page.',
          '[Ask three to five happy customers for a Google review](guide:reviews-and-word-of-mouth).',
        ],
      },
      { kind: 'h', text: 'Weeks 3 and 4: more signs' },
      {
        kind: 'checklist',
        items: [
          '[Copy your Google listing to Bing](guide:bing-places).',
          '[Make a Pinterest account](guide:pinterest-account) and pin five of your best photos.',
          '[Claim a free Nextdoor page](guide:local-free-places), and join one or two local Facebook groups.',
          '[Make a QR code](guide:qr-codes) for your tags, thank-you cards and business cards.',
        ],
      },
      { kind: 'h', text: 'Weeks 5 to 8: keep showing up' },
      {
        kind: 'p',
        text: 'Now the work is small: the weekly and monthly lists below. At the end of week 8, look at [How do I know if it is working?](guide:is-it-working) and decide with Nathan whether a small ad is worth trying.',
      },
      { kind: 'h', text: 'Every week, about 15 minutes' },
      {
        kind: 'bullets',
        items: [
          'Post one photo of something you made on Facebook and Instagram. The same photo is fine for both.',
          'Add the same photo to your Google listing as an update.',
          'Answer new messages, comments and reviews. A short "Thank you so much!" is enough.',
          'Ask one happy customer for a review.',
        ],
      },
      { kind: 'h', text: 'Every month, about 30 minutes' },
      {
        kind: 'bullets',
        items: [
          'Add two or three new photos to your website.',
          'Check your hours, phone and email are the same everywhere.',
          'Look at the numbers on Google and Facebook.',
          'Pin a few new photos on Pinterest.',
        ],
      },
      { kind: 'seealso', items: ['my-week', 'is-it-working', 'make-profiles-match'] },
    ],
  },
  // Checked 2026-10-05: Google Business Profile Help "Understand your Business Profile performance"
  // (support.google.com/business/answer/9918094): views on Search and Maps, calls, website clicks;
  // only for verified profiles, signed in to the owning account. Instagram professional dashboard
  // and Facebook Page insights are named generally (Meta renames these often). Analytics facts
  // verified in the repo: GA4 G-JTX5TMPVQ0, property 557338771 in the Nixon Creative Studio account,
  // live since 2026-10-04 (docs/08-deployment-and-status.md, vault). Cloudflare Web Analytics is not
  // set. Mary Ann has no GA login: Nathan task. Referral list target
  // requestAQuotePage.referralOptions (title "Answers they can pick from"). The quote email includes
  // the referral answer (src/pages/api/quote.ts). Referral options rechecked live 2026-10-05
  // (Pinterest, Nextdoor, Google Maps, A QR code on a tag or card present). The owner email row
  // "Where they found you" (src/lib/quote-email.ts, words from describeUtm in src/lib/utm.ts, e.g.
  // "QR code on a hang tag or label (campaign fall-fair)") shows only when the visit carried utm
  // tags; the customer email never shows it. QR links carry
  // utm_source=qr&utm_medium=<placement>&utm_campaign=<batch or YYYY-MM> (src/lib/qr/url.ts).
  {
    slug: 'is-it-working',
    category: SECTION,
    group: PLAN,
    title: 'How do I know if it is working?',
    icon: 'overview',
    lead: 'Where to look once a month, and what the numbers mean.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 20 minutes once a month',
    cost: 'Free',
    body: [
      { kind: 'h', text: 'The best number: quote requests' },
      {
        kind: 'p',
        text: 'Count them once a month. Each quote email also shows what the customer picked for "How did you hear about MAS Monograms?", so keep a tally in a notebook. You can change the answers they pick from:',
      },
      {
        kind: 'path',
        items: ['Pages on my website', 'Request a Quote page'],
        link: { doc: 'requestAQuotePage', field: 'referralOptions' },
      },
      {
        kind: 'p',
        text: 'If they scanned one of your QR codes first, the email has an extra line, **Where they found you**. For example: "QR code on a hang tag or label (campaign fall-fair)". The words in brackets are the name you gave that batch.',
      },
      { kind: 'h', text: 'Your Google listing' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Search Google for **MAS Monograms** while signed in to your Google account.',
            see: 'Your listing, with tools for you.',
          },
          {
            text: 'Press `Performance`.',
            see: 'How many people viewed your listing, pressed call and pressed website.',
          },
          { text: 'Write the three numbers in your notebook, so you can compare next month.' },
        ],
      },
      { kind: 'h', text: 'Facebook and Instagram' },
      {
        kind: 'p',
        text: 'On Facebook, open your Page and look for `Insights`. On Instagram, tap `Professional dashboard` on your profile. Look at **reach**, which is how many people saw your posts, and at which post did best. Make more like that one.',
      },
      { kind: 'h', text: 'Your website' },
      {
        kind: 'p',
        text: 'Your website counts its visitors with Google Analytics, in an account Nathan looks after. Ask him for the numbers once a month.',
      },
      { kind: 'h', text: 'What to do with the numbers' },
      {
        kind: 'table',
        head: ['What you see', 'What to do'],
        rows: [
          [
            'A few more people each month',
            'Keep going. Small numbers at first are normal for a new home business.',
          ],
          [
            'Few people see your Google listing',
            'Ask for more reviews, and add photos and updates.',
          ],
          ['People visit, but do not ask for quotes', 'Tell Nathan. That is a website question.'],
          ['After 60 days', 'Look at it all with Nathan, and decide about a small ad.'],
        ],
      },
      {
        kind: 'seealso',
        items: ['get-found-60-day-plan', 'simple-online-ads', 'qr-codes', 'quote-requests'],
      },
    ],
  },
  // Checked 2026-10-05 against Google Business Profile Help: create a profile
  // (support.google.com/business/answer/10514137), service-area businesses and hiding the address,
  // up to 20 areas, about 2 hours driving (answer/9157481), guidelines incl. "If you are a
  // service-area business, you should hide your business address" and "use as few categories as
  // possible" (answer/3038177), verification methods phone/text, email, live video, mail, Search
  // Console website verification, review up to 5 business days, video requirements (answer/7107242),
  // review link "Read reviews > Get more reviews > Copy", QR on computer only (answer/16816815), no
  // incentives for reviews (answer/3474122), posts Update/Offer/Event (answer/7342169), scam
  // warnings (answer/14509283). Category names "Embroidery service" and "Monogramming service" are
  // NOT on an official Google list (Google publishes none); they appear in a third-party 2026
  // category list (daltonluka.com), so the step says "if it is offered". The address decision (hide
  // it) assumes pickup is by arrangement; if Mary Ann keeps staffed customer hours at home, revisit.
  // Landing page business.google.com/us/business-profile/ (www.google.com/business redirects there).
  // Site side rechecked 2026-10-05 after the Get found site pass: siteSettings.googleReviewUrl
  // ("Your Google review link") drives the footer and thank-you "Leave a review" link
  // (src/lib/review-link.ts; words from reviewLinkLabel, "Words on your review link");
  // googleBusinessUrl ("Your Google listing link") is unhidden and feeds LocalBusiness sameAs
  // (sameAsLinks in src/lib/schemas.ts), nothing visible. The listing Share button is not in the
  // official help pages checked: the step offers copying the browser address first. Brand kit Google
  // pictures from src/lib/brand/brandKit.ts (logo 720x720, cover 1080x608, "under Photos, add it as
  // your Logo / Cover photo").
  {
    slug: 'google-business-profile',
    category: SECTION,
    group: MAPS,
    title: 'Get my business on Google Search and Maps',
    icon: 'place',
    lead: 'Your free Google listing is the box with your name, stars, phone and photos. This is the most important sign of all.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 30 minutes, then up to a few days for Google to check it',
    cost: 'Free',
    ready: [
      'A Google account. The one you use for Gmail is fine.',
      'Your phone nearby, for a code Google may send.',
      'Three or four good photos of your work.',
      'From `My brand kit`: the Google Business Profile logo and cover photo.',
    ],
    body: [
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Ask Nathan before you start',
        text: 'He can connect your Google account to the website first, which may let Google approve you straight away. It is also a good one to do together on a call.',
      },
      { kind: 'h', text: 'Set it up' },
      {
        kind: 'path',
        items: ['Google Business Profile'],
        link: { url: 'https://business.google.com/us/business-profile/' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Press `Manage now` (or `Get started`) and sign in with your Google account.',
            see: 'A box asking for your business name.',
          },
          {
            text: 'Type **MAS Monograms**. If Google suggests a business with your name, pick it. If not, choose to create a new one.',
          },
          {
            text: 'For the kind of business, type **Embroidery** and pick **Embroidery service** if it is offered, or the closest match.',
            see: 'A question asking if customers can visit you.',
          },
          {
            text: 'Answer **No**. You work from home, so this keeps your home address private. Customers will still find you in your area.',
            see: 'A box asking which areas you serve.',
          },
          {
            text: 'Add the towns you serve: St. Matthews, Calhoun County, Orangeburg, Columbia and others nearby. Google asks you to stay within about two hours of driving.',
          },
          {
            text: 'Type your phone number, and use your quote page as the website.',
            see: 'A list of ways to verify. That means Google checks the business is really yours.',
          },
          {
            text: 'Pick the easiest way it offers: a text, a call, an email, a video or a postcard.',
            see: 'Either "verified", or a note that Google is reviewing it. That can take up to 5 business days.',
          },
        ],
      },
      {
        kind: 'copy',
        label: 'Your quote page',
        text: 'https://mas-monograms.com/request-a-quote/',
      },
      { kind: 'h', text: 'Fill it in, once it is verified' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Press `Edit profile` and paste your short "About me". The words are in [Make my profiles match](guide:make-profiles-match).',
          },
          {
            text: 'Add **Monogramming service** as a second kind of business if Google offers it. Two is plenty.',
          },
          { text: 'Add your hours. Use the hours you are happy to answer the phone.' },
          {
            text: 'Under Photos, add the logo and the cover photo from your brand kit, then three or four photos of your work.',
            see: 'Your logo and photos on the listing. New photos can take a little while to appear.',
          },
        ],
      },
      { kind: 'h', text: 'How you know it worked' },
      {
        kind: 'p',
        text: 'On your phone, search Google for **MAS Monograms St. Matthews**. Your listing shows near the top. It shows in Google Maps too.',
      },
      {
        kind: 'fold',
        title: 'Google asks for a video',
        body: [
          {
            kind: 'p',
            text: 'It may want a minute of film showing your work, your embroidery machine and threads, and that you run the business. Because you work from home this can feel personal, so do it on a call with Nathan.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Google says someone else owns my business',
        body: [
          {
            kind: 'p',
            text: 'Stop and ask Nathan. Google has a way to ask for it back. Do not make a second listing: Google can take both down.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'It is still not verified after a week',
        body: [{ kind: 'p', text: 'Ask Nathan. Do not start again with a second listing.' }],
      },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'Google never phones you for money',
        text: 'If someone offers to "verify your listing" for a fee, hang up. See [Calls and offers to ignore](guide:staying-safe).',
      },
      {
        kind: 'seealso',
        items: ['google-listing-upkeep', 'reviews-and-word-of-mouth', 'bing-places'],
      },
    ],
  },
  // Split from google-business-profile on 2026-12-19; the same sources and dates apply.
  {
    slug: 'google-listing-upkeep',
    category: SECTION,
    group: MAPS,
    title: 'Look after my Google listing',
    icon: 'place',
    lead: 'Once Google has checked it: a photo a week, your review link, and connecting it to your website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes a week',
    cost: 'Free',
    body: [
      { kind: 'h', text: 'Every week: add an update' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Search Google for **MAS Monograms** while signed in to your Google account.',
            see: 'Your listing, with tools for you.',
          },
          { text: 'Press `Add update` (or `Posts`).' },
          { text: 'Add a photo of something you made and two short sentences.' },
          {
            text: 'Add a `Learn more` button that goes to your quote page, then post it.',
            see: 'Your update on the listing.',
          },
        ],
      },
      { kind: 'h', text: 'Once: get your review link' },
      {
        kind: 'p',
        text: 'This is the link you send to happy customers. With it on your website too, a "Leave a review" link shows at the foot of every page, and after someone asks for a quote.',
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'On a computer, open your listing and press `Read reviews`, then `Get more reviews`.',
            see: 'A short link and a QR code.',
          },
          { text: 'Press `Copy`, and paste the link into a note on your phone as well.' },
          {
            text: 'In the Studio, open `My business details` and paste it into `Your Google review link`.',
          },
          { text: 'Press `Publish`.', see: 'The link is on your website in about 2 to 3 minutes.' },
        ],
      },
      {
        kind: 'path',
        items: ['My business details'],
        link: { doc: 'siteSettings', field: 'googleReviewUrl' },
      },
      {
        kind: 'p',
        text: 'To change what the link says, use the box `Words on your review link`.',
      },
      { kind: 'h', text: 'Once: connect your listing to your website' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Open your listing on Google and copy its web address from the top of your browser.',
          },
          {
            text: 'In `My business details`, paste it into `Your Google listing link`, then press `Publish`.',
            see: 'Nothing you can see. Your website now tells Google which listing is yours.',
          },
        ],
      },
      {
        kind: 'seealso',
        items: ['reviews-and-word-of-mouth', 'is-it-working', 'business-details'],
      },
    ],
  },
  // Checked 2026-10-05: bingplaces.com now redirects to bing.com/forbusiness (new Bing Places
  // launched, Search Engine Journal 2025-10-03). Import from Google Business Profile flow ("Import
  // from Google Business Profile", Allow, pick the business, Save) from daltonluka.com 2026
  // walkthrough and SEJ; verification by phone/SMS, email or postcard per Microsoft Q&A threads.
  // Bing’s own help pages did not render for the fetch tool; re-check when the screens are walked
  // live.
  {
    slug: 'bing-places',
    category: SECTION,
    group: MAPS,
    title: 'Show up on Bing',
    icon: 'search',
    lead: 'Bing is the search on many Windows computers. It can copy your Google listing in a few minutes.',
    diy: 'mixed',
    checked: CHECKED,
    takes: 'About 15 minutes',
    cost: 'Free',
    ready: [
      'Your Google listing, set up and verified.',
      'Your Google account email and password. You type these yourself.',
    ],
    body: [
      {
        kind: 'path',
        items: ['Bing Places for Business'],
        link: { url: 'https://www.bing.com/forbusiness' },
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Sign in with the same Google account your Google listing uses.',
            see: 'A choice to bring in your business from Google.',
          },
          { text: 'Press `Import from Google Business Profile`.' },
          {
            text: 'Press `Allow`. This only lets Bing copy your business details.',
            see: 'Your business from Google, in a list.',
          },
          { text: 'Pick MAS Monograms and check the name, phone, website and hours.' },
          {
            text: 'Press `Save` or `Done`.',
            see: 'Your business on Bing. If it asks you to verify, pick the easiest way it offers.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'After a few days, search bing.com for **MAS Monograms St. Matthews**. Your business card shows.',
      },
      {
        kind: 'fold',
        title: 'It will not copy from Google',
        body: [
          {
            kind: 'p',
            text: 'Type the details in by hand instead, or leave it for a call with Nathan. Bing matters less than Google.',
          },
        ],
      },
      { kind: 'seealso', items: ['google-business-profile', 'apple-maps', 'staying-safe'] },
    ],
  },
  // Checked 2026-10-05: Apple renamed Business Connect to "Apple Business";
  // businessconnect.apple.com redirects to business.apple.com. Apple Support "Add a single location
  // in Apple Business" (support.apple.com/guide/business/add-a-single-location-abcb98816a34/web):
  // name, address with map marker, category, phone, website, hours; verification by phone call with
  // a 4-digit code or company verification. Company verification options (Apple Business Connect
  // guide): paper review (business license or utility bill showing name and address), domain
  // validation (DNS TXT, which Nathan could do in Cloudflare), App Store Connect. Apple newsroom
  // 2024-10-16: businesses without a physical location can now register. Apple help does not explain
  // hiding a home address, so the guide does not promise a Maps pin.
  {
    slug: 'apple-maps',
    category: SECTION,
    group: MAPS,
    title: 'Show up on Apple Maps',
    icon: 'place',
    lead: 'A free listing for iPhone users. It asks for more proof than Google, so do it with Nathan, and after Google.',
    diy: 'ask',
    checked: CHECKED,
    takes: 'About 30 minutes, then a few days for Apple to check it',
    cost: 'Free',
    ready: [
      'An Apple Account, the one you use on your iPhone.',
      'Your Google listing done first.',
      'Maybe a paper with the business name and address, such as a business license or a utility bill.',
      'Nathan on a call.',
    ],
    body: [
      { kind: 'path', items: ['Apple Business'], link: { url: 'https://business.apple.com' } },
      {
        kind: 'steps',
        items: [
          { text: 'Sign in with your Apple Account.', see: 'Questions about your business.' },
          {
            text: 'Add the name MAS Monograms, your phone number, and your quote page as the website.',
          },
          {
            text: 'Follow the steps to prove the business is yours. Apple may phone you with a 4-digit code, or ask for a paper.',
            see: 'A note that Apple is checking. It can take a few business days.',
          },
          { text: 'Once it is checked, add your hours, your logo and a few photos.' },
        ],
      },
      {
        kind: 'p',
        text: 'To see if it worked, search for MAS Monograms in the Maps app on an iPhone.',
      },
      {
        kind: 'fold',
        title: 'Is it worth it?',
        body: [
          {
            kind: 'p',
            text: 'Apple Maps is mostly for places people visit, and you keep your home address private, so what it shows for you is limited. It comes after Google, Facebook and Instagram. If Apple asks for a paper you do not have, it is fine to stop there.',
          },
        ],
      },
      { kind: 'seealso', items: ['google-business-profile', 'bing-places', 'staying-safe'] },
    ],
  },
  // Verified 2026-10-05 from the repo and vault, not guessed: docs/08-deployment-and-status.md says
  // mas-monograms.com is a verified Domain property in Search Console (DNS TXT in Cloudflare); vault
  // note decision 2026-10-04 "Search Console verified, sitemap submitted". Live
  // https://mas-monograms.com/robots.txt lists Sitemap: https://mas-monograms.com/sitemap-index.xml
  // (200 on 2026-10-05). LocalBusiness data: src/lib/schemas.ts localBusinessSchema (name, website,
  // email, telephone, address city/state, areaServed, sameAs from socialLinks) injected by
  // BaseLayout.astro on every page. Search Console user roles (Owner / Full / Restricted, Settings >
  // Users and permissions) from support.google.com/webmasters/answer/7687615.
  {
    slug: 'tell-google-site-exists',
    category: SECTION,
    group: MAPS,
    title: 'Does Google know about my website?',
    icon: 'link',
    lead: 'Yes. Nathan has done this part. Here is what was done, and how you can help.',
    diy: 'self',
    checked: CHECKED,
    cost: 'Free',
    body: [
      { kind: 'h', text: 'What Nathan has done' },
      {
        kind: 'bullets',
        items: [
          'Your website is signed up with **Google Search Console**, the free tool for website owners, since October 2026.',
          'Google has a list of every page, and your website keeps that list up to date by itself.',
          'Every page tells Google your business name, town, phone, email and the area you serve.',
        ],
      },
      { kind: 'h', text: 'How you can help' },
      {
        kind: 'bullets',
        items: [
          'Keep adding photos and words now and then. A website that changes looks alive to Google.',
          'Put your website link on every profile: Google, Facebook, Instagram, Pinterest.',
        ],
      },
      {
        kind: 'p',
        text: 'To check, search Google for **MAS Monograms**. It can take a few weeks for many of your pages to show, because Google decides by itself how often to show a new website.',
      },
      { kind: 'seealso', items: ['google-business-profile', 'google-preview', 'is-it-working'] },
    ],
  },
];
