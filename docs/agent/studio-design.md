# Mary Ann's Studio: the interface design

Written 2026-12-18, **built 2026-12-19** (starter card 241). What differs from this page is under "What was built
differently" at the end; the settings are in `src/sanity/studioInterface.config.ts`. It takes the new family Studio interface (grouped side menu,
calm Home, content as tables, focused editor), which was first built for another site and is being made shared in the
starter, and works out what it should be for this one. Who edits and what they do is in `docs/agent/studio-plan.md`;
this file says what the screen looks like and where everything goes.

## The idea: the worktable

One person runs this shop from home, often from her phone with a piece of work in her other hand. So the Studio is
her worktable, not an office dashboard. The things she touches every week (a photo, the quote requests, what sold) are
within reach; the things she sets once (fonts, menus, legal pages) are in the drawers.

Three rules follow:

1. **Her jobs come before the website's parts.** The menu starts with photos, quote requests and clearance. "Pages"
   comes second.
2. **Her words stay.** She has learned "Edit my content", "Edit on the page", "My photo library", "Make a QR code" and
   the rest. The frame changes; the names do not.
3. **The pictures are the list.** She knows a piece by how it looks, so photos, clearance items and fonts show large
   pictures, and Home shows her latest work.

## Who edits, and the weekly jobs

| Who      | View                               | Where                                               |
| -------- | ---------------------------------- | --------------------------------------------------- |
| Mary Ann | Staff view, larger type, no Delete | Phone at the worktable; a computer for longer jobs  |
| Nathan   | Administrator                      | A computer; shop categories, legal pages, buy links |

| Every week                        | What she calls it   | One press from                                |
| --------------------------------- | ------------------- | --------------------------------------------- |
| Add a photo of something she made | Add a photo         | Home, the New menu, Quick update on the phone |
| Answer the quote requests         | My quote requests   | Home, the menu (with a count)                 |
| Mark a clearance item sold        | Mark something sold | Home, Quick update                            |
| Share one photo on social media   | Share a photo       | The weekly list on Home (done outside)        |
| Clear the Checkup                 | Checkup             | Home's "Needs you", the menu                  |

Through the year: an order deadline before a holiday, a season page, a notice, an away notice.

## The menu

A Midnight rail on the left on a computer; the same list in the phone drawer. Groups fold, the rail collapses to
icons, and both choices are remembered in that browser. Group titles are hers, not a filing system's.

| Group            | Item                                       | Opens (ids do not change)                                                                       | Count          |
| ---------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------- |
| (no title)       | Home                                       | tool `home`                                                                                     |                |
| **On my table**  | Quick update                               | tool `quick-update`                                                                             |                |
|                  | Photos of my work                          | pane `photos`                                                                                   | photos         |
|                  | Messages                                   | tool `messages` (hint: "Quote requests from your website")                                      | new, in claret |
|                  | Clearance and prices                       | pane `clearance-and-prices;clearance-items`, with Price tags in the table's header              | still for sale |
| **My website**   | Edit on the page                           | tool `presentation`                                                                             |                |
|                  | Edit my content                            | tool `structure`, on the overview                                                               | unpublished    |
|                  | Pages on my website                        | pane `pages` (the main pages, guides for customers, Clearance, now-and-then pages, legal pages) |                |
|                  | Gift guides and seasons                    | pane `collections`                                                                              | pages          |
|                  | Notices across the top                     | pane `notices`                                                                                  | showing now    |
|                  | Questions and answers                      | pane `questions`                                                                                |                |
|                  | Fonts, threads and categories              | pane `fonts-threads-categories;fonts`, with Thread colors and Shop categories in the header     |                |
| **My shop**      | My business details                        | pane `siteSettings`                                                                             |                |
|                  | My photo library                           | tool `media`                                                                                    |                |
|                  | Make a QR code                             | tool `qr-codes`                                                                                 |                |
|                  | My brand kit                               | tool `brand-kit`                                                                                |                |
|                  | My notes and ideas                         | pane `notes-and-ideas`                                                                          |                |
| **Keep it tidy** | Checkup                                    | tool `checkup`                                                                                  | needs doing    |
|                  | Report                                     | tool `report` (administrators only, as today)                                                   |                |
|                  | Trash                                      | pane `trash`                                                                                    |                |
| At the foot      | Site Guide, View my website, Collapse menu | tool `site-guide` (her handbook), the live site                                                 |                |

"Edit my content" stays a row of its own because her guides, the tour and the phone all name it. If the shared menu can
only show desk lists under Content, the same lists sit under "Edit my content", always open, in the order above.

A list's count is a plain number. Only Messages gets the claret badge: a person is waiting for an answer.
**Recently edited** (three rows) sits under the groups on a computer. The developer's Vision tool falls under "More" in
local development only.

### Top bar

Paper, with a running-stitch hem along its foot. Left: the screen's name in Fraunces, with the way back under it.
Middle: the search box ("Find a photo, a page or a job", Ctrl K). Right: **New**, the account menu.

- **New** offers exactly today's Create menu (`CREATE_MENU`): a photo, a clearance item, a question, the three
  notices, the six season pages, then a price tag, font, thread color and shop category. The first three are on top;
  notices and season pages sit under their own small headings so sixteen rows do not read as one long list.
- **Account menu:** Site Guide, Show me around, Keyboard shortcuts, Appearance, View my website, Sign out.
- **Notification bell:** off. With one editor, Home's "Needs you" and the Messages count already say it.

The command palette adds her jobs as plain verbs: Mark a clearance item sold, Change a price, Put up a notice, Order
deadline, I am away for a while, Change my phone number or email, Make a QR code, Download my logo.

## Home: the worktable

Not a grid of equal cards. On a computer it is a band across the top, then one wide column of things to do beside a
narrower column of things to know.

1. **The band.** Midnight, with a large sketched drawing ("The worktable", from the `largeArt` set) beside the greeting. It replaced the earlier banner picture `hoop-thread.svg` on 2026-12-20; the seal, gold running stitch and claret
   thread stay in the band's own styling. "Good morning, Mary Ann." in Fraunces, with the word _Monograms_ in the gold swash lettering as today, and
   the line "Nothing changes on your website until you press Publish."
2. **Quick actions, as hang tags** that hang from the stitched hem of the band: kraft card, a punched hole, one of her
   own small pictures (hoop, tag, tote) and the words. On a phone they are a two-across grid, 48px or taller.
   - Add a photo of my work (the one claret tag)
   - See my quote requests
   - Mark something sold (Quick update, `mark-sold`)
   - Change a price
   - Put up a notice
   - The sixth, Change my phone number or email, is a quiet text link after the tags, so nothing from today is lost.
3. **Wide column**
   - **Needs you.** Quote requests still New first, then Checkup findings marked Needs doing, changes not published,
     then "worth a look". Each row has a picture where there is one, one line, one button. Empty: the hoop, "All
     stitched up. Nothing needs you right now."
   - **My weekly 15 minutes.** Her five jobs on one sewn line with lozenge steps, as today. Content jobs tick
     themselves; the hand ticks keep using the same weekly record.
   - **Fresh off the hoop.** Her last four photos in wooden hoops (square corners when a photo is marked "keep it to
     the square gallery views"), and a fifth empty hoop: "Add one".
4. **Narrow column**
   - **Your website.** Live, Updating or Taking a while, when it last updated, View my website. Three sewn steps:
     Saved, Building, On the website. No live thumbnail: the home page draws on a canvas and would be a blank or heavy
     frame, and her own photos are the better picture.
   - **Coming up.** Notices starting or ending soon, and season pages with an order-by date. Empty: "No dates coming
     up. Christmas, Mother's Day and wedding season are good times for an order deadline."
   - **Last changes.** Five rows, with the status pill.
   - **Visitors.** The same numbers as today, and one calm line while it is not set up.
5. **Your pages**, folded: every page, list and tool link in today's `kitConfig.pages`, so no old way in is lost.
6. **Foot:** Site Guide, Ask Nathan, Show me around, What's new, and the
   staff view switch for Nathan.

On a phone: greeting (the banner's phone art, short), tags, Needs you, weekly list, hoops, website, then the rest.

## Lists

Full-width tables with search, tabs, a row menu and tick boxes. Tabs use her words.

| List                     | Picture              | Columns                                              | Tabs                                         | Opens on       |
| ------------------------ | -------------------- | ---------------------------------------------------- | -------------------------------------------- | -------------- |
| Photos of my work        | Large hoop or square | What it shows, Kind of item, Font, Favorite          | All, On my website, Not published, Favorites | Her order      |
| Clearance items for sale | Large                | Item, Sale price, Was, How many left, Buy link       | For sale, Sold, Not published, All           | For sale       |
| Price tags               | none                 | Price tag, Price per piece, From, Up to, Highlighted | All                                          | Her order      |
| Embroidery fonts         | Wide sample          | Font, Style, Popular                                 | All, Not published                           | Her order      |
| Thread colors            | Color chip           | Color, Family, Thread number                         | All                                          | Name           |
| Shop categories          | Square               | Category, Address, Favorite                          | All                                          | Her order      |
| Questions and answers    | none                 | Question, Shown on, Topic                            | All, Not published                           | Her order      |
| Gift guides and seasons  | Square               | Page, Order by, Address                              | All, On my website, Not published            | Newest first   |
| Notices across the top   | none                 | Notice, Shows from, Comes down                       | Showing, Coming up, Finished, All            | Ending soonest |
| Legal pages              | none                 | Page, Last updated                                   | All                                          | Title          |

- **Dragging stays.** Six lists (photos, clearance items, price tags, questions, fonts, categories) are put in order by
  dragging, and that order is what visitors see. Each of those tables has a header link, **Put in order**, that opens
  today's drag list. The table opens sorted by that same order (`orderRank`), so the two always agree.
- **A photo has no title.** Its name is the picture's description (`image.alt`), then its caption, then "A photo that
  needs a few words". Tables, Last changes, the palette and the editor bar all need that rule, or every photo reads
  "Untitled".
- **Bulk actions:** Publish, and Move to Trash only for the types in `trashTypes`. Never for categories, pages or legal
  pages.
- **Sold** is a row-menu action on clearance items if the shared table allows one; otherwise it stays in Quick update and
  the editor.
- The two "as a table" panes (`clearance-table`, `price-tags-table`) are replaced by these tables. Their ids must still
  open the new ones.

## The editor

One bar at the top: the way back ("Photos of my work"), the name, the status, **Publish** (claret). Undo, Redo, "Copy a
link...", Move to Trash and the rest stay in the three-dots menu.

| Type                                  | Left: the work                                   | Right: the cards                                                                                                            |
| ------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `galleryItem` (photo)                 | `image`, `tags`                                  | Status; What it is (`relatedCategory`, `relatedFont`); Where it shows (`featured`, `hoopFit`)                               |
| `clearanceItem`                       | `name`, `images`, `description`                  | Status with `sold`; Price (`salePrice`, `originalPrice`, `quantityAvailable`); Buy button (`stripePaymentLink`); `featured` |
| `pricingTier`                         | One column: it is five short boxes               |                                                                                                                             |
| `faqItem`                             | `question`, `answer`                             | Status; Where it shows (`showOnHowItWorks`, `showOnPricing`, `category`)                                                    |
| `font`                                | `name`, `previewImage`, `description`, `bestFor` | Status; On the website (`styleTag`, `popular`, `atelierStyle`)                                                              |
| `threadColor`                         | One column, short                                |                                                                                                                             |
| `itemCategory`                        | Words and photos, by its tabs                    | Status; Web address (locked `slug`); Card (`cardImage`, `startingPrice`, `featured`); Google                                |
| `collection` (season page)            | Words, photos, items                             | Status; Web address; Dates (`orderBy`); Main photo (`heroImage`); Google                                                    |
| `announcement` (notice)               | `message`, `link`, `internalTitle`               | Status with `enabled`; Dates (`startDate`, `endDate`); Look (`style`)                                                       |
| `legalPage`                           | `title`, `body`                                  | Status; Web address (locked); Dates; Google                                                                                 |
| The page documents (Home, Pricing...) | Their tabs as today                              | Status; Google (`seoPreview`, `seoTitle`, `seoDescription`, `seoImage`)                                                     |
| `siteSettings`                        | Its tabs, one column                             | Status                                                                                                                      |

- **Ready to publish** checks, in her words: the photo has a description and a kind of item; a clearance item has a
  photo, a price and a buy link (or is Sold); a question has an answer and a page to show on; a notice has a last day; a
  page with a Google box has a description. It uses the rules in `checkupRules.ts`, so it and the Checkup cannot
  disagree. It reminds, it never blocks.
- **Edit on the page** gets the new toolbar and page outline. Its page list keeps the order of `PreviewNavigator`, and
  every click target in `.claude/rules/live-preview.md` still works.
- **The section editor is off.** No live page type is built from sections here.
- Publish says "about 2 to 3 minutes". The site deploys through Cloudflare Workers Builds, so the watch reads
  `/build-info.json` only.
- Larger type is kept: the shared text sizes must come through `readableTheme.ts`, not be fixed in pixels.

## The look

Direction D, "The Atelier", from `DESIGN.md`. What makes this Studio hers at a glance: Midnight cloth down the left,
a gold running stitch for "you are here", kraft hang tags for actions, work shown in hoops.

- **Rail.** Midnight with the faint twill (`/studio-art/weave-midnight.svg`). The Hoop Seal (`seal-dark.svg`) and "MAS"
  with _Monograms_ in the swash italic. The current item lifts to Midnight Raised with a vertical gold running stitch of
  four stitches at its left edge, in place of a solid bar. Groups are parted by a short stitched rule.
- **Icons.** Plain line icons in the rail and menus. Her six small pictures (hoop, needle, spool, hang tag, tote, seal)
  go where there is room to enjoy them: the tags, list headings, empty states. Never both at once.
- **Cards** are Paper sheets on Linen: 1px soft border, 6px corners, no shadow. One card on a screen may have an inner
  running stitch (the weekly list). More than one is wallpaper.
- **Type.** Fraunces for screen names, card titles and the greeting (440 to 560, never bold); the swash italic for one
  word on a screen; Mulish for everything else. Body 16px or more, 13px the floor.
- **Motion.** The stitch at the current item and the weekly line draw once, 200ms. Reduced motion shows them finished.
- **Empty and loading states.** One large sketched drawing (starter card 249, `public/studio-art/large/`; the tote stands for an empty photo list, "Gallery pieces"), a short line and one button. The old empty hoop with its claret thread tail (`hoop-thread.svg`, `EmptyHoop`) remains where no large drawing covers the screen.
  Loading bars are flat Linen with no shimmer.

### Colors and contrast

Measured with the WCAG formula. Text needs 4.5:1, control edges and icons 3:1.

| Use                          | Light                              | Ratio | Dark                              | Ratio |
| ---------------------------- | ---------------------------------- | ----- | --------------------------------- | ----- |
| Text on a card               | Ink `#26312E` on Paper `#FBF8F1`   | 12.68 | Linen `#F4EEE3` on `#26201B`      | 13.94 |
| Text on the page ground      | Ink on Linen `#F4EEE3`             | 11.65 | Linen on `#1A1512`                | 15.68 |
| Quiet text on a card         | `#5A5148` on Paper                 | 7.32  | `#C8C0B0` on `#26201B`            | 8.91  |
| Links and focus ring         | Indigo `#28486B` on Paper          | 8.88  | Gold Light `#F0D58A` on `#26201B` | 11.18 |
| Main button                  | White on Claret `#8C3A2E`          | 7.61  | `#1A1512` on Gold Light           | 12.58 |
| Control edge                 | `#847A63` on Paper                 | 4.00  | `#8A96A8` on `#26201B`            | 5.37  |
| Hang tag words               | Ink on Kraft `#E2CFA9`             | 8.80  | the same tag                      | 8.80  |
| Rail words                   | `#C8C0B0` on Midnight `#0F1B2D`    | 9.57  | the same rail                     | 9.57  |
| Rail, current item           | Linen on Midnight Raised `#172A42` | 12.57 | the same rail                     | 12.57 |
| Rail stitch and group titles | Gold `#D9B15F` on Midnight         | 8.56  | the same rail                     | 8.56  |
| Messages badge               | White on Claret                    | 7.61  | the same badge                    | 7.61  |

Midnight Raised against Midnight is only 1.19:1, so the lift alone cannot mark the current item. The gold stitch and
`aria-current` do.

| Status pill             | Light                       | Ratio | Dark                   | Ratio |
| ----------------------- | --------------------------- | ----- | ---------------------- | ----- |
| On my website           | `#2F5A45` on Sage `#DDE2D0` | 5.94  | `#B9D3BF` on `#24352B` | 8.11  |
| Changes not published   | `#6B4716` on `#F3E6C8`      | 6.68  | `#F0D58A` on `#3D3018` | 8.93  |
| Needs you               | White on Claret             | 7.61  | White on Claret        | 7.61  |
| Coming up               | `#1C3550` on `#DCE4EC`      | 9.77  | `#BFD3E6` on `#1C3550` | 8.17  |
| Sold                    | Claret on Blush `#F1DFD7`   | 5.90  | `#F1C9BD` on `#4A221B` | 9.00  |
| Not published, Finished | `#5A5148` on `#EAE3D4`      | 6.08  | `#C8C0B0` on `#332C25` | 7.61  |

Every pill says its state in words. Light is the first-visit default, as now; dark stays because the Studio has an
Appearance choice today. The website itself still has no dark mode.

## Before and after: nothing may go missing

Tick each one when checking the build.

- **Tools (11):** Home, Report, Quick update, Edit my content, Edit on the page, Messages, My photo library, Site Guide
  (her handbook, with search and print), Checkup, Make a QR code, My brand kit. Vision in local development.
- **Desk (12 items):** business details, pages (with legal), photos, clearance and prices, fonts/threads/categories,
  questions, season pages, notices, QR, brand kit, notes and ideas (My notes with its Overview, Ideas to grow), Trash.
  Plus the safety net that lists any type the desk does not place.
- **Document actions:** Publish with its note, Undo, Redo (and the keyboard pair), Copy a link, Move to Trash, Bring it
  back, Delete forever (administrator, asks twice), no Unpublish/Delete/Duplicate on one-of-a-kind pages.
- **Form helpers:** locked addresses, Google preview, letter counts, "How to" chips, Help for this page, drag to
  reorder, starting templates, Unsplash, badges (Sold, Needs a photo, Add a short description for Google).
- **Home:** the weekly list and hand ticks, quick actions, Fix-it findings, is it live, visitors, recent changes, Your
  pages, help, What's new, the welcome and the five tours.
- **View rules:** staff view (no Report, no Delete, no Drafts menu), one publishing model, no Releases, Tasks or Comments,
  token sign-in.
- **App:** the `/studio` splash, the install manifest and the offline page, the status line.

Tour stops that must resolve: `home-banner`, `home-quick-actions`, `home-this-week`, `home-is-it-live`, `home-recent`,
`navbar-status`, `tool:*`, `quick:*`, `field:*`, `publish`. About a dozen lines in the guides say "top bar" or "along the
top" for things that move to the menu. They change in the same PR, and the guide pictures are retaken after it.

## Left out, and why

- **This Sunday, Rota, Contacts, Church accounts, Calendar, Requests, RSVPs:** another kind of business. No dead
  code, words or art from them comes here.
- **Inbox:** Messages already does the job for one form and one person.
- **Scheduled publishing and Archive:** this site has one publishing model on purpose. Notices already start and stop by
  their own dates.
- **Sign-in approval, team features:** one editor.
- **An order or job tracker.** Tempting for a maker, but it would need new stored customer data and she has not asked.
- **Earlier versions:** still off until its backups and token are set up.

Nothing here needs a new dependency, a schema change, a new Cloudflare resource or a write to the dataset.

## What this design needs from the shared code

1. Desk lists and tools together in one menu group, or (the fallback) lists always shown under "Edit my content".
2. A table header link that opens a drag list, and a table that can sort by `orderRank`.
3. The name of a document set per type, for photos (`image.alt`).
4. Tabs, columns and status words from the site's config, with a filter per tab (For sale, Sold, Showing).
5. Light and dark, the rail's ground, texture and current-item marker, and text sizes, all from config.
6. A Home whose card order and columns are the site's, with the weekly list and one card of the site's own.
7. A publish watch that works from `/build-info.json` alone.
8. `pricingTier` and `threadColor` able to stay in one column.

## What was built differently (2026-12-19)

The shared code has fixed shapes in a few places, so these parts of the design took its form:

- **One extra column in each table.** Photos show the kind of item; clearance shows the price, what it was and how many
  are left in one line; questions show where they appear. The other columns in the Lists table are one press away, in
  the editor.
- **"Sold" is not in a table row's menu.** It is in Quick update, on a Home tag and at the top of the editor.
- **Home's two columns are even-handed** (the shared "split"), not a wide one beside a narrow one.
- **Built-in tab names are the shared ones** (Drafts, not "Not published"). Her own tabs use her words.
- **Dragging.** Each list that can be dragged sits beside its table as "Put ... in order", and keeps its old id
  (`clearance-items`, `price-tags`, `fonts`, `categories`). Photos and questions got new ids for it, because
  their old ids (`photos`, `questions`) now open the folder with the table.
- **The two "as a table" panes are gone**, and so are their ids: nothing in the Studio linked to them. A browser
  bookmark to one of them lands in Clearance and prices with nothing open beside it.
- **Season pages and notices** keep one New button each; it asks which ready-made one to start from.

## Starter cards 244 to 247 (2026-12-19)

Brought in from the starter the same day. Settings and shared code are described in `docs/agent/studio-interface.md`.

- **Card 244, keeps your place and shows your pages.** A menu link goes back to where she last was in that tool; screens
  fade inside a View Transition; one title and one Publish; a card after Publish (Saved, Building, Live) and small
  pictures of pages in the tables. Pictures are the live page in a same-origin frame, which `public/_headers` allows
  with `frame-ancestors 'self'` (it has no `X-Frame-Options`). The switch is `pictures: false` in
  `studioInterface.config.ts`.
- **Card 245, one bad entry can never stop the site updating.** Every slug field uses `addressRule()`
  (`src/sanity/addressRule.ts`), which replaced the site's own `schemaTypes/_address.ts` and its
  `address-rules.test.ts` (that test also checked `public/_redirects`; the build's last step,
  `scripts/check-deploy-files.mjs`, now takes out any `_redirects` or `_headers` line Cloudflare would refuse and names it
  in the build log). `getStaticPaths` on the category, collection and legal pages filter with `buildableAddress`,
  `sanityFetch` passes answers through `withoutGaps`, and the Checkup names untidy addresses
  (`addressRules` in `kit.config.ts`, a route for each type with a page). This site has no `redirect` or `shortLink`
  type, so `redirects.ts` and `short-links.ts` are copied only because the Checkup rules import them. CI runs
  `npm run test:awkward` after the link check: one build from deliberately awkward content.
- **Card 248.** `scripts/awkward-build.mjs` is the shared copy again: it looks for the good redirect only where a site has a
  `redirect` type. "Before you publish" and the Checkup look links up among everything published, skipped types included.
- **Card 246.** `BaseLayout.astro` builds the tab title with `pageTitle()` (joined with " — ", as before, so no tab
  changed); pages that show an entry's name use `firstText()`. Guides and tours say "the three dots at the bottom
  right"; Publish is in the top bar on a computer and at the bottom on a phone.
- **Card 247.** The site never had scheduled publishing, so only the copy came. Home's `Coming up` card is about notices
  and seasons and stays. `src/sanity/urls.ts` now uses the browser's own address, then `site.url`, never localhost
  (`src/lib/studio-site-url.test.ts`).
