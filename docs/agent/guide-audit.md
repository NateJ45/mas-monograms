# Guide audit, 2026-12-19

Every guide and tour in Mary Ann's Studio, compared with the Studio as it is now. This is the plan for the rewrite. No guide has been rewritten yet, and the rewrite waits for the shared wiki layout from the starter.

**How it was checked.** The test bench opened 30 screens at 1440px and 7 plus the phone menu at 375px, and recorded the words, buttons, tour hooks and document menus on each. A script then compared every clickable name in the guides with those screens and the Studio's code. Two things the bench cannot show were checked in code only: live quote requests in Messages, and the page preview in Edit on the page. The bench signs in as an administrator, so what Mary Ann sees with her own sign-in still needs a look.

## The short answer

|                                      | Guides                                   |
| ------------------------------------ | ---------------------------------------- |
| All guides                           | 56                                       |
| Out of date                          | **21**                                   |
| ...with a wrong or stale instruction | 14 (one of them also has an old picture) |
| ...where only the picture is old     | 7                                        |
| Words still match the Studio         | 35                                       |

- Every Studio button a guide names still exists. What went stale is where things are, what has been added since, and the pictures.
- All 8 pictures are from 2026-10-19 and show the old Studio.
- The outside steps (Google, Apple, Bing, Facebook, Instagram, Pinterest, Stripe) were not rechecked. Their own notes say 2026-10-05.

## Guides with a wrong or stale instruction (14)

| Guide                  | What is out of date                                                                                                                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `start-here`           | Says boxes "open on the right". The editor now fills the screen. Says Publish is at the bottom right: there is one at the top as well. "The line at the top" is now the strip that says "Website up to date".                                               |
| `find-your-way`        | Leaves out Quick update, Gift guides and seasons, and Notices across the top. Does not use the menu's own headings (On my table, My website, My shop, Keep it tidy). Says Messages works "once Nathan has switched it on": it has been on since 2026-10-30. |
| `edit-on-the-page`     | The link card says "In the bar at the top of the Studio". It is in the menu on the left.                                                                                                                                                                    |
| `share-before-publish` | Says the share button is on pages and shop categories. It is also on photos, clearance items, price tags, questions and thread colors. It is not on the Monogram preview, which the guide does not say.                                                     |
| `notice`               | Says Quick update is "in the bar at the top". It is in the menu.                                                                                                                                                                                            |
| `photo-description`    | "The list on the left now shows your description." There is no list beside the form now.                                                                                                                                                                    |
| `clearance-add`        | "The name shows in the list on the left": same. Sold, how many are left, prices and the Stripe link are now in cards beside the form. Old picture.                                                                                                          |
| `add-a-category`       | Sends her through the tabs for everything. The web address and the card photo are now in cards beside the form.                                                                                                                                             |
| `quote-requests`       | Has a note for when "the list is still being switched on". It is on.                                                                                                                                                                                        |
| `my-year`              | Sends her to visitor numbers on Home. That card still says they are not switched on (see `docs/PENDING.md`).                                                                                                                                                |
| `made-a-mistake`       | Says only Nathan can look up an earlier version. The editor has a History button now.                                                                                                                                                                       |
| `cant-find`            | Says to click `Search`. On a computer it is a box that says "Search or jump to...", and it also opens pages and tools.                                                                                                                                      |
| `red-message`          | Sends her to tabs with a red mark. Photos, questions, fonts and clearance items have no tabs. Leaves out the "Before you publish" checks and the "1 to do" label.                                                                                           |
| `before-asking`        | Says Checkup is "in the bar at the top". It is in the menu, under Keep it tidy.                                                                                                                                                                             |

## Guides where only the picture is old (7)

`questions`, `add-a-photo`, `my-week`, `quick-update`, `photo-from-phone`, `order-deadline`, `away-notice`.

Pictures to retake from the bench: `home-weekly`, `quick-update-tiles`, `deadline-form`, `away-form`, `post-photo-form`, `photo-new-form`, `clearance-new-form`, `question-form`. Drop any that only repeats the step beside it.

Five guides name a picture that was never taken: `publish-button`, `price-tag-form`, `notice-templates`, `clearance-sold-switch`, `messages-list`. Take the first four. `messages-list` needs made-up requests.

## Guides whose words still match (35)

- **Editing (17):** `undo-a-change`, `business-details`, `change-a-price`, `google-preview`, `page-words-form`, `season-page`, `monogram-preview`, `what-each-page-is`, `reorder-photos`, `photo-focus`, `round-hoop`, `clearance-sold`, `stripe-link`, `add-a-font`, `add-a-thread`, `nothing-happened`, `deleted-something`.
- **Get found (16):** `get-found-start`, `get-found-60-day-plan`, `google-business-profile`, `apple-maps`, `bing-places`, `facebook-page`, `instagram-account`, `pinterest-account`, `local-free-places`, `tell-google-site-exists`, `simple-online-ads`, `reviews-and-word-of-mouth`, `photos-that-sell`, `make-profiles-match`, `is-it-working`, `staying-safe`.
- **Brand and print (2):** `qr-codes`, `brand-kit-anywhere`.

Small additions for the rewrite: `clearance-sold` should explain "How many are left", because that box's "How to" link opens it; `google-preview` should say the boxes are inside a fold-out; `season-page` and `add-a-font` should say which boxes are in the side cards.

The five quick answers at the top of the Site Guide (`HelpPane.tsx`) are still true. The red note answer should also mention "Before you publish".

## Tours (5, 20 stops)

| Tour                  | Finding                                                                                                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First visit (7 stops) | Every stop points at something real on a computer. On a phone the menu is closed, so Quick update, Edit my content and Site Guide have nothing to point at and the note sits mid-screen. It does not mention Search or the New button. |
| Home (3)              | Correct. Leaves out Needs you, Fresh off the hoop, Your pages and Coming up.                                                                                                                                                           |
| Quick update (5)      | Correct. Four of the nine jobs are not in it, which is fine for a tour.                                                                                                                                                                |
| First photo (3)       | Correct. There are two Publish buttons now, so the words should say either one works.                                                                                                                                                  |
| Quote requests (2)    | Correct on a computer. The first stop has the same phone problem.                                                                                                                                                                      |

The welcome and the Home line both say nothing is public until she presses Publish. **That is not true of Quick update**, where everything except a photo goes up straight away. The rewrite should say so in the welcome, `start-here` and the tour.

## Missing for the new Studio

1. Find anything: the search box, Ctrl K, and what it can open.
2. The New button, and what each choice starts.
3. Lists: the labels across the top (For sale, Sold, Drafts), hoops or a plain list, and the menu on each row.
4. The editor: side cards, Live or Draft, "Before you publish", the two Publish buttons, and Help for this page.
5. Bring back an earlier version, using History.
6. Change a clearance price. Quick update has the job; no guide has the steps.
7. What the Checkup shows and how to clear it.
8. My photo library, and how it differs from Photos of my work.
9. My notes and ideas, including who to ask for help.
10. Light or dark, making the menu smaller, and keyboard shortcuts (one short page).

Report and the staff view are for administrators, so they stay out of her guides.

## Split, join or drop

| Now                                                            | Do                                                              |
| -------------------------------------------------------------- | --------------------------------------------------------------- |
| `google-business-profile` (about 980 words)                    | Split: get listed; look after the listing each week             |
| `qr-codes` (about 890)                                         | Split: make a code; print and test it                           |
| `brand-kit-anywhere` (about 740)                               | Split: which logo to use; printing; colors and fonts            |
| `facebook-page` (about 630), `instagram-account` (about 560)   | Split each: set it up; what to post                             |
| `local-free-places` (about 525)                                | Split: free listings; fairs and local groups                    |
| `reviews-and-word-of-mouth` (about 470)                        | Split: ask for a review; cards and word of mouth                |
| `questions`                                                    | Split: change one; add one                                      |
| `quick-update`                                                 | Move "Put the Studio on your phone like an app" to its own page |
| `undo-a-change` and `made-a-mistake`                           | Join as "I made a mistake"                                      |
| `share-before-publish`, `simple-online-ads`, `get-found-start` | Keep as one page. Put the background in fold-outs               |

Nothing is dropped outright. A split keeps the old address on its first page. The joined page needs the old address to keep opening something.

## Proposed section tree

1. **Start here**: How your Studio works. Finding your way around. Find anything. The editor, box by box. Lists.
2. **Your week**: My weekly 15 minutes. Quick updates. The Studio on my phone. Answer the quote requests. What the Checkup shows. My year at a glance.
3. **Photos of my work**: Add a photo. Add one from my phone. Describe it. Choose the important part. Keep it out of the round hoops. Put photos in order. Take photos that sell. My photo library.
4. **Clearance and prices**: Add an item. Mark it sold. Change a clearance price. Change a price on the Pricing page. Make a Stripe link.
5. **Words on my website**: Click and type on the page. Change words the form way. Phone, email, address and hours. Change a question. Add a question. The Monogram preview. How a page looks on Google. Show someone before I publish. What each page is for.
6. **Notices and seasons**: Put up a notice. A holiday order deadline. I am away. A gift guide or season page.
7. **Fonts, threads and categories**: Add a font. Add a thread color. Add a shop category.
8. **Get found**
   - The plan: Why people are not finding me. The 60-day plan. How do I know it is working?
   - Maps and search: Google (two pages). Apple. Bing. Tell Google my website exists.
   - Social: Facebook (two). Instagram (two). Pinterest. Make my profiles match.
   - Local and word of mouth: Free listings. Fairs and groups. Ask for a review. Cards. Simple online ads. Calls to ignore.
9. **Brand and print**: QR codes (two pages). Which logo to use. Printing. Colors and fonts.
10. **Something's wrong?**: Nothing changed. I made a mistake. Bring back an earlier version. I moved something to Trash. I cannot find something. A red message. Before you ask for help.
11. **About the Studio**: Light or dark, and shortcuts. My notes and ideas.

Sections 1 to 7 follow her menu. Get found is the only one that needs a second level.

## Her own guide files, and what the shared layout can replace

| File                                                                        | Verdict                                                                                                                |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `components/GuideView.tsx`                                                  | **Replace**, once the layout supports the list below.                                                                  |
| `components/HelpPane.tsx`                                                   | **Replace** with the shared guides home. The quick answers become "Something's wrong?".                                |
| `guides/types.ts`                                                           | **Replace** with the shared guide type.                                                                                |
| `guides/index.ts`                                                           | **Shrink** to the section list, the guides for each page type and the "How to" links. Its converter and search can go. |
| `guides/content.ts`, `weekAndSeasons.ts`, `getFound.ts`, `brandAndPrint.ts` | **Keep**: these are her words. Re-cut into one file per section.                                                       |
| `guides/shots.ts`                                                           | **Keep**: her pictures and their descriptions.                                                                         |
| `guides/videos.ts`                                                          | **Delete** when the shared kit stops importing it.                                                                     |

### What the shared layout must support

1. **"What you will see" under a step.** 204 steps have one. The shared steps are plain strings, and today her converter has to flatten it.
2. **Who can do it**: You can do this yourself, Mostly yourself, or Check with Nathan first. As quiet text beside the minutes to read.
3. **What it costs**, one line, for the outside services.
4. **"Before you start, have ready"**: a short list at the top, with ticks.
5. **How long the job takes**, which is not the minutes to read.
6. **A checked date for each guide.** Hers is inside a private `maintenance` note with sources. Only the date may ever be shown.
7. **"Take me there" to six kinds of place**: a list, a page, a box on a page, a new item from a starting point, a tool, or an outside website in a new tab.
8. **Three kinds of callout**: tip, careful, why.
9. **Two levels of sections**, for Get found.
10. **Old addresses that open the new page**, for the joined guide.
11. **"Who to ask"** read from her notes (`studioNotes.helpContact`), with a plain fallback.
12. **Text to copy**, with a copy button: the ready-made profile words and review messages. New, and the Get found guides need it most.
13. **Opening at a heading, with focus moved there.** Two box links rely on it: `notice` at "The full way, with a ready-made notice" and `questions` at "Add a new question". If either heading or page changes, change `GUIDE_FOR_FIELD` in the same commit.
14. **Printing one guide** with its who, time, cost and "have ready" lines.
15. **Guide text at 18px on a computer**, as now.

### Noticed in shared code (for the starter)

- Tour stops that point at the menu have nothing to point at on a phone. They should open the menu or be skipped.
- The empty Trash says "a page, a post or anything else". This site has no posts, and pages cannot go to Trash.
- A list in her own order shows "Select Reset Order from the menu above" when an item has no place yet. She would not know what that means.
- Home's line "Nothing is public until you press Publish" is not true of Quick update.
