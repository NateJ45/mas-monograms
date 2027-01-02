# 06: Sanity Content Model

> **Status: overview only. The source of truth is the code**, not this file. The live schema lives in
> `src/sanity/schemaTypes/` and the queries that consume it in `src/lib/queries.ts`. This doc is a plain-
> language map of what exists so you don't have to open twenty files to get the shape — but when the two
> disagree, the code wins. (The original build-time spec, with a different planned model, is preserved in
> the git history.)

Two principles the model follows:

1. **Structure over freeform** where content repeats (steps, FAQ items, pricing tiers), so Mary Ann fills
   fields instead of formatting a blob and the front end renders consistently.
2. **Singletons** for one-of-a-kind pages, **collections** for repeatable content, so the Studio stays
   tidy. Singletons are enforced (not duplicable/deletable) by `src/sanity/editorActions.ts`, wired in the repo-root `sanity.config.ts`.

---

## Mary Ann's Studio pass (2026-10-05, Phase A)

Spec: `docs/superpowers/specs/2026-10-05-studio-direction.md`. What changed in the schema, all render-neutral
(field NAMES are unchanged; no data was written):

- **Titles, descriptions and messages are plain words**, written for Mary Ann: what the box is and where it
  shows on the website, never "field", "slug", "schema", "URL", "CTA", `<em>` or an em-dash. The wording
  every page repeats (Google title and description, share picture, headline lines, closing banner, photo
  words) lives once in `src/sanity/schemaTypes/_copy.ts` and is spread into each literal `defineField`.
  `scripts/audit-studio.mjs` check 5 keeps it that way.
- **Fields are in page order** with at most six tabs per form, named after the parts of the page a visitor
  sees ("Top of the page", "Item circles", "Closing banner at the bottom"...), and "Google and sharing" is
  always last and collapsed. "All fields" stays the default tab (her 2026-07-03 request), so a form reads the
  page top to bottom.
- **Required means required for the page to work.** Only the page headlines, the collection essentials
  (a photo of her work, a clearance item's name, photo, sale price and Stripe link, a question and its answer,
  names, web addresses and colour codes) and the Monogram preview's control labels (no fallback in code) stay
  required, each with a friendly message. Every length limit is a yellow warning, never a red error. Labels
  with a fallback in code say what shows when they are left empty.
- **Hidden, data kept** (the site no longer reads them): `homePage.heroImages` (it was required and showed a
  red "No items"), `homePage.gallery*` (the old gallery band), `homePage.cta*` (shadowed: `FinalCta.astro`
  reads `final*` first, all filled), `howItWorksPage.stepsSubhead`, `aboutPage.heroImage` (fallback for
  `makerPhoto`, which is set), `styleGalleryPage.additionalFilterTags`, 21 old `requestAQuotePage` labels
  (`emailHelp`, `phoneHelp`, `itemTypeOtherLabel`, `monogramDetails*`, `placementLabel/Placeholder/Help`,
  `fontPreferenceGuideLinkLabel`, `fontPreferenceOtherLabel`, `colorPreference*`, `fileUpload*`,
  `specialInstructions*`, `errorMessage`), `siteSettings.standardTurnaround` / `rushOrdersAvailable` / `rushTurnaround`
  (`googleBusinessUrl` was hidden too, and unhidden the same day by the Get found site pass),
  `itemCategory.featured`, `threadColor.swatchImage`, `pricingTier.minQuantity` /
  `maxQuantity`, `clearanceItem.featured`. A hidden field is still queried where it was; unhide it in the same
  change that makes the page read it again.
- **No longer required** (they were red marks on live documents): `font.previewImage` (10 of 18 fonts have no
  photo; a font without one is simply left off the guide, and the "Needs a photo" badge says so),
  `itemCategory.heroImages` / `cardImage` (the item page borrows gallery photos; "Bring Your Own Item" has
  neither on purpose), and seven quote-form labels that were empty.
- **Document type titles** are what she calls them: "Photo of my work" (`galleryItem`), "Clearance item",
  "Price tag" (`pricingTier`), "Question and answer" (`faqItem`), "Shop category" (`itemCategory`), "Thread
  color", "Embroidery font", "Legal page", "My business details" (`siteSettings`), "Monogram preview"
  (`atelierSettings`), "Home page" and so on. Page previews carry a one-line subtitle (where the page lives).
- **Search weights** (`__experimental_search`, PORTS card 34): name/question/label/photo words and tags on the
  collections; headline and Google title on the 13 pages (applied in `schemaTypes/index.ts`).
- **Starting templates** (`src/sanity/templates.ts`): "New photo of my work", "New clearance item", "New
  question and answer", with [bracketed prompts] in her voice; a box still holding brackets gets a yellow note
  (`bracketsLeft` in `_copy.ts`). Tested by `src/lib/studio-templates.test.ts`.
- **Phase B (2026-10-05): `studioNotes.helpContact`** ("Who to ask for help", optional string, Studio-only,
  never on the website). The Site Guide's "Ask for help" guide shows it at the top; empty, the guide just
  names Nathan (`src/sanity/components/useGuides.ts`). Nothing is
  pre-filled: Nathan fills it in. `studioNotes` shows on the desk as Help > "My notes". The `studioGuide`
  document is no longer on the desk (the repo handbook in `src/sanity/guides` replaced it) but is kept.

## Phase D: safety and polish (2026-10-05)

- **Drag order: `orderRank`** (a LexoRank string, `@sanity/orderable-document-list` 2.0.9 `orderRankField`,
  hidden, new items at the end) on `galleryItem`, `clearanceItem`, `pricingTier`, `faqItem`, `font` and
  `itemCategory`. Their `displayOrder` boxes are **hidden, not deleted**: every site query orders by
  `orderRank asc, displayOrder asc` (`RANK_ORDER` in `src/lib/queries.ts`), so anything without a rank keeps
  its old place. The FAQ queries project `displayOrder` as the item's 1-based position in rank order
  (`FAQ_POSITION`; `FaqAccordion` re-sorts each topic by it), falling back to the old number. `threadColor` is
  left out on purpose: the chart sorts by hue in code. Backfilled 2026-10-05 by
  `scripts/backfill-order-rank.mjs` (105 documents, ranks in `displayOrder asc, _id asc` order, the order GROQ
  already used; second apply 0 changes; backup `tmp/backups/production-2026-10-05-order-rank.tar.gz`). A drag
  patches the PUBLISHED copy at once (no Publish needed) and the "Rebuild live site" webhook (create, update,
  delete on published documents) rebuilds the site.
- **`trashedItem`** ("Something in the Trash"): what "Move to Trash" keeps (`title`, `kind`, `deletedAt`,
  `wasPublished`; hidden `originalType`, `originalId`, `payload`). `payload` is JSON text holding the published
  copy and the unpublished changes separately (`src/sanity/lib/trash.ts`). The site never reads this type; the
  original is deleted when it goes to the Trash (one transaction), so no site query needs a filter.
- **`seoPreview`** ("How this looks on Google"): a value-less box at the top of "Google and sharing" on the 10
  page singletons with Google boxes, `itemCategory` and `legalPage`; its input
  (`components/GooglePreviewInput.tsx`) draws the Google result and the shared-link card and stores nothing.
- **Locked addresses:** `itemCategory.slug` and `legalPage.slug` use `components/LockedAddressInput.tsx`: the
  normal box (with Generate) until the page has a published address, then the address and "Ask Nathan to change
  this: it changes the page address." No redirects are filed (see `.claude/rules/sanity-studio.md`).

---

## Singletons

**`siteSettings`** ("My business details") — global identity used in the header/footer and JSON-LD: title,
tagline, email, phone, address, service area, opening hours, nav items, footer columns, social links, SEO
defaults, `businessType` (drives the LocalBusiness schema.org type) and price range. The turnaround fields
are hidden since 2026-10-05 (nothing reads them). `googleReviewUrl` ("Your Google review link", optional
`url`, http/https, a warning not an error, added 2026-10-05 for Phase E) is the short link people use to
leave her a Google review. The Studio's "Make a QR code" tool reads it (empty, the tool falls back to a link
she pastes into the tool, kept in her browser's localStorage), and since the Get found site pass
(2026-10-05) so does the site.

Get found site pass (2026-10-05, all optional, plain titles):

| Field                                 | Title                      | What the site does with it                                                                                                                                                                                                                                                                              |
| ------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `siteSettings.googleReviewUrl`        | Your Google review link    | A small review link in the footer's contact cluster and a line under the next steps on `/thank-you`, both opening in a new tab, drawn ONLY when it is a real `https` address (`src/lib/review-link.ts`). Empty: nothing drawn, HTML unchanged.                                                          |
| `siteSettings.reviewLinkLabel`        | Words on your review link  | The words on both links; empty falls back to "Leave a review".                                                                                                                                                                                                                                          |
| `siteSettings.googleBusinessUrl`      | Your Google listing link   | Unhidden. Added (when a valid `https` address) to the LocalBusiness `sameAs`, after the social links (`sameAsLinks()` in `src/lib/schemas.ts`). Not drawn on the page.                                                                                                                                  |
| `siteSettings.socialLinks[].platform` | Which site                 | Gained `Nextdoor`. TikTok, YouTube and Nextdoor now have their own footer and phone-menu icons (Nextdoor uses a house: Tabler has no Nextdoor mark).                                                                                                                                                    |
| `requestAQuotePage.referralOptions`   | Answers they can pick from | Content only: "Pinterest", "Nextdoor", "Google Maps" and "A QR code on a tag or card" added before "Other" by `scripts/seed-referral-options.mjs` (append-if-missing, published doc and any draft, `ifRevisionId`; backup `tmp/backups/production-2026-10-05-referral.tar.gz`; second apply 0 changes). |

**Page singletons** — one per page, each holding all the words + images for that page:
`homePage`, `howItWorksPage`, `pricingPage`, `aboutPage`, `requestAQuotePage`, `shopIndexPage`,
`styleGalleryPage`, `fontGuidePage`, `threadChartPage`, `clearancePage`, `thankYouPage`, `notFoundPage`.

**`atelierSettings`** (added 2026-10-04, Direction D "The Atelier") — every word of the live monogram preview:
section `eyebrow`/`headline`/`subhead`; control labels (`initialsLabel`, `initialsHint`, `styleLabel`,
`threadLabel`, `fabricLabel`); `styles[]` (`key` is one of `classic|script|block|circle|single` and is fixed by
the code, `label`, `blurb`); `fabrics[]` (`key`, `label`, `color` hex, `note`); `sampleMonograms[]` (made-up
initials only, 1 to 3 letters); `replayLabel`, `ctaLabel`, `disclaimer` (the "preview, Mary Ann confirms the
proof" line); `heroTryLabel`, `heroPlaceholder`. Desk: Pages on my website > "Monogram preview".
"Who is it for?" group (2027-01-02, 19 optional strings): the question and its three choices (`whoLabel`,
`whoOne`, `whoCouple`, `whoLetters`), the name boxes (`firstNameLabel`, `middleNameLabel`, `lastNameLabel`,
`otherNameLabel`, `sharedNameLabel`, `oneHint`, `coupleHint`, `swapLabel`), the reading line (`readingLetter`,
`readingMiddle`, with `{letter}` and `{name}`), the quote form's line (`namesLine` with `{names}`, `namesAnd`), the
rule in one line (`orderRule`, also on the quote form and the thread chart) and the two example names
(`exampleOne`, `exampleCouple`, three names with commas). Empty means the same words from
`src/lib/monogram-words.ts`, which are also each box's gray words; `monogramWords()` picks. The ORDER of the
letters is code (`src/lib/monogram-order.ts`), not a setting. Seeded by `scripts/seed-monogram-words.mjs`.
Read with `getAtelierSettings()`. Seeded by `scripts/seed-atelier.mjs` (dry run by default, `--apply` to write;
`createIfNotExists` so a re-run never overwrites Mary Ann's edits). It is in `SINGLETON_TYPES` in
`src/sanity/editorActions.ts` (since 2026-10-05 the one list), so the Studio cannot duplicate or delete it.

**`fontGuidePage`, "Which letter goes where" group (2027-01-02, 11 optional strings):** `orderEyebrow`,
`orderHeadline`, `orderIntro`, a title and text for each of the three stitched samples (`orderOneBigTitle` /
`orderOneBigText`, `orderOneEvenTitle` / `orderOneEvenText`, `orderCoupleTitle` / `orderCoupleText`),
`orderSingleNote` and `orderLinkLabel`. Drawn by `components/atelier/LetterOrder.astro`; empty shows
`LETTER_ORDER_WORDS` (`src/lib/monogram-words.ts`). The names in the samples are `atelierSettings.exampleOne`
and `exampleCouple`. Same seed script.

**`homePage` additions (2026-10-04, all optional):** `marqueeEyebrow` (trust group), `categoriesNote`,
`makerQuote` / `makerSignature` / `makerFacts[]` (about group), studio wall `wallEyebrow` / `wallHeadline` /
`wallSubhead` / `wallCtaLabel` (new "Studio wall" group), closing banner `finalEyebrow` / `finalHeadline` /
`finalSubhead` / `finalCtaLabel` / `finalCtaHref` (new "Closing thread banner" group). Existing fields are
untouched. `makerFacts` must hold only true statements.

**`requestAQuotePage.noScriptMessage` (2026-10-04, optional, Submit group):** the note shown at the top of the
quote form ONLY to visitors whose browser has JavaScript off (a `<noscript>` block; the bot check and the send
both need JavaScript). `siteSettings.email` (as a `mailto:` link) and `siteSettings.phone` (as a `tel:` link)
follow it. Seeded by `scripts/seed-hoopfit.mjs`. Code fallback: "This form needs JavaScript to send."

**Label fields that replaced hard-coded words (2026-10-04, all optional, seeded by
`scripts/seed-pending-fields.mjs`):**

| Where              | Field(s)                                                                                                                                                               | Used by                                                                                                                                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `siteSettings`     | `menuContactLabel` (Navigation)                                                                                                                                        | the phone menu's contact eyebrow ("At the bench")                                                                                                                                                                                  |
| `pricingPage`      | `tierPricePrefix` (Pricing tiers)                                                                                                                                      | the small word above each price tag ("from")                                                                                                                                                                                       |
| `fontGuidePage`    | `popularLabel`, `tryItLabel`                                                                                                                                           | the popular-font badge; the "try it" link (blank label hides the links)                                                                                                                                                            |
| `thankYouPage`     | `responseTimeLabel`, `nextStepsLabel`                                                                                                                                  | the label inside the response-time box; the heading over the numbered steps                                                                                                                                                        |
| `styleGalleryPage` | `filterToggleLabel`, `resultsAnnouncement` (`{filter}`, `{count}`, `{total}`), `requestLabel`; "Photo viewer" group: `lightboxLabel`, `lightbox{Close,Prev,Next}Label` | the phone filter button, the screen-reader status, the per-photo link, the lightbox (also on `/[slug]`)                                                                                                                            |
| `styleGalleryPage` | (2026-10-05) `introCtaLabel`; `fontCaption` (`{font}`); `filterGroupName`, `filterFallbackHeading`, `moreTagsLabel` (`{count}`), `lessTagsLabel`                       | the intro button ("Start your quote"); the font line under each photo and in the viewer (also on `/[slug]`); the filter block's screen-reader name, the heading used when no filter groups are set, the "+ N more" / "Less" toggle |
| `clearancePage`    | `quantityLeftLabel` (`{count}`)                                                                                                                                        | "{count} left" on an item; blank hides it                                                                                                                                                                                          |
| `threadChartPage`  | `filterLabel`                                                                                                                                                          | the colour search box label                                                                                                                                                                                                        |
| `atelierSettings`  | `pauseLabel`, `playLabel` (Buttons & notice)                                                                                                                           | the home hero's Pause/Play button and the Marquee's (WCAG 2.2.2)                                                                                                                                                                   |
| `notFoundPage`     | (existing) `seoTitle`, `seoDescription`                                                                                                                                | now actually read by `getNotFoundPage` and `404.astro`                                                                                                                                                                             |

**Query notes:** `getAllThreadColors()` now returns `slug` as a plain string (it was the `{current}` object; no
caller used it). `getGalleryItemsForWall(limit)` returns featured items first with `hotspot`/`crop`. Every
gallery photo and category card photo has had a hotspot since 2026-10-04 (`scripts/set-hotspots.mjs`); the
category queries and `getAllGalleryItems`/`getFeaturedGalleryItems` project it through `IMG_HOOP` (the plain
`IMG` projection still drops it), so a hoop crops its square around the hotspot. Category hero photos borrow
the hotspot of the gallery item that uses the same picture; the few with no gallery twin fall back to the
focal point in code.

Common shape across pages: an SEO group (collapsed in the Studio), a hero (eyebrow/headline/subhead), the
page's own sections, and a bottom CTA banner. `requestAQuotePage` is the outlier — it stores every form
label, help line, placeholder, section heading, and the referral-source options.

---

## Collections

| Type            | Drives                                                      | Notes                                                                                                                                                                                                                                                                                |
| --------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `itemCategory`  | the `/[slug]` shop pages + the Shop-by-Item grid            | name, slug, description, hero images, card image, trust-strip lines, starting price, order, featured; optional `galleryHeading`, `requestSimilarLabel`, `crossSellHeading`, and `bannerEyebrow`/`bannerHeadline`/`bannerSubhead` (blank banner = the Shop by Item page's banner)     |
| `font`          | the Font & Lettering Guide + the quote form's font dropdown | name, `previewImage` (a photo of the stitched lettering — NOT a web font), `styleTag`, `bestFor`, `popular`; optional `atelierStyle` (one of the 5 preview style keys: the card links to `/?style=<key>#atelier`, which preselects it)                                               |
| `threadColor`   | the Thread Color Chart                                      | name, hex (approximate), DMC number, swatch image, color family                                                                                                                                                                                                                      |
| `galleryItem`   | the Style Gallery (and featured items on Home/About)        | image, related category, related font, tags, featured, order; optional `hoopFit` (`good` default / `poor`: "Show it in a round hoop?", see below)                                                                                                                                    |
| `pricingTier`   | the Pricing page + "Business at a glance"                   | quantity/complexity label, price per piece, note, highlighted, optional `highlightLabel` (badge on a highlighted tag), order                                                                                                                                                         |
| `clearanceItem` | the Clearance page                                          | name, description, images, original + sale price, `stripePaymentLink`, quantity, sold, order                                                                                                                                                                                         |
| `faqItem`       | the How It Works + Pricing FAQs                             | question, answer (Portable Text), category, `showOnHowItWorks` / `showOnPricing` flags                                                                                                                                                                                               |
| `legalPage`     | `/legal/[slug]` (Privacy, Terms, Accessibility)             | title, slug, body (Portable Text), last-updated, optional `lastUpdatedLabel`                                                                                                                                                                                                         |
| `trashedItem`   | nothing on the site (Studio Trash only)                     | a restorable copy of something moved to the Trash; registered by the shared Studio kit since 2026-10-18 (same fields)                                                                                                                                                                |
| `collection`    | `/collections/[slug]` (gift guides and season pages)        | 2026-10-18. name, slug, eyebrow, headline, intro, `orderBy`, hero photo, `photoTags` (photos DERIVED by tag), `photos` (picks first), `categories` (items to start from), `itemsHeading`, `ctaLabel`, banner, Google fields. Six season starting points in `src/sanity/templates.ts` |
| `announcement`  | the notice across the top of every page (`BaseLayout`)      | 2026-10-18 (was an unregistered leftover). message, `enabled`, style (`info` / `highlight` / `urgent`: linen, indigo, midnight), `startDate`, `endDate`, link, `internalTitle`. Quick update makes them; dates honoured in the browser too                                           |

"Order" in the rows above is the drag order (`orderRank`) since Phase D; the old `displayOrder` number is hidden
and only breaks ties.

**`galleryItem.hoopFit` (2026-10-04).** Some photos cannot make a good circular crop (two items side by side, a
small design in a tall photo, a close-up that fills the circle). `poor` keeps a photo out of every round hoop
(`HoopFrame`) while it still shows in the square gallery views and the lightbox; unset reads as `good`. The
`IMG_HOOP` projection in `src/lib/queries.ts` copies the flag (and the gallery photo's hotspot, when the category
photo has none of its own) onto any `itemCategory.heroImages[]` / `cardImage` that uses the same picture, and
`src/lib/hoop.ts` does the picking: a category page's hoop cluster swaps a poor hero photo for a good photo from
the same category's gallery (compact hotspots first), a category card falls back to the first good hero photo,
and `getFeaturedGalleryItems` (the `/about` "recent work" hoops) leaves poor ones out. Flagged on 2026-10-04 by
`scripts/seed-hoopfit.mjs` (setIfMissing): `galleryItem-20260316-165705`, `-monogram-39`, `-design-25`,
`-design-34`, `-design-29`, `-greeting-card-03`, `-monogram-37`, `-wreath-sash-05`, `-wreath-sash-06`.

**Types that were removed** (do not reintroduce without real content): `testimonial`, `popularCombination`,
and the old `stats` strip. There is also no `service` or `journal*` type — those were leftovers from the
starter template and are gone.

---

## Studio-only helper singletons ("Start Here" handbook)

Not rendered on the public site. Since 2026-10-05 they sit under "Help (how do I...?) > Older guides (some
parts are out of date)" in the desk, below the short answers pane; Phase B replaces them with a handbook held
as repo data:

- `studioGuide` — "How your website works" (site map + step-by-step how-tos + tip cards + optional video link).
- `studioNotes` — the editable business notes behind "Your business at a glance".
- `studioPlaybook` — "Grow your studio" (Google Business, reviews, social, local marketing, keeping the site fresh).

Seeded by `scripts/seed-studio-guides.mjs`. Since 2026-10-04 its default mode (dry run, `--apply` to write)
only ADDS the sections listed in `NEW_SECTIONS` (by fixed `_key`) to the live `studioGuide`, so Mary Ann's edits
survive; `--replace-all --apply` is the old full createOrReplace and overwrites her edits. The
"Monogram Preview (live stitching)" map row and how-to were added this way on 2026-10-04. See `docs/08` and
the studio components in `src/sanity/components/`.

---

## Who edits what

Mary Ann edits all of the above in the Studio without touching code. The thing that requires a developer is
**changing the shape of a type** (adding/removing/renaming a field), because existing documents and the
front-end queries both depend on the current shape. Two rules learned the hard way:

- After any schema change, run `npm run typegen` to regenerate `src/lib/sanity.types.ts`.
- Removing a field from a schema does **not** delete its data — the Studio will flag the leftover value as
  an "unknown field." Unset the value from affected documents too (see `scripts/fix-orphan-data.mjs`).
