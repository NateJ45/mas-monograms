# 08: Deployment & Current Status

The "as-built" companion to docs 01–07 (which are the pre-build spec). This is the source of truth
for how the site runs today and what's left before a public launch.

Last updated: 2026-07-03.

---

## Live URLs

| What                              | URL                                               |
| --------------------------------- | ------------------------------------------------- |
| Site (Cloudflare Worker)          | https://mas-monograms.nathanjnixon86.workers.dev/ |
| Custom domain                     | `mas-monograms.com` — **pending** DNS cutover     |
| Sanity Studio (Mary Ann's editor) | https://mas-monograms.sanity.studio/              |
| GitHub repo                       | `NateJ45/mas-monograms` (private)                 |
| Sanity project / dataset          | `xp3elugr` / `production`                         |

---

## How a deploy happens

2026-10-03: staging abandoned; `main` is the only branch. Work on a short-lived branch, PR into `main`, merge on green CI (`build` and `test`); the merge is the production deploy.

The GitHub repo is connected to **Cloudflare Workers Builds**. Every push to `main` triggers
`npm ci && npm run build` in Cloudflare's CI and auto-deploys the result. There is **no manual
`wrangler deploy`** in the normal flow.

> **ACTION REQUIRED since 2026-08-28 (Astro 7 / adapter 14).** The deploy command must now
> name the generated config: **`npx wrangler deploy -c dist/server/wrangler.json`**. With
> `@astrojs/cloudflare` 14 the build splits into `dist/client` (static assets) and
> `dist/server` (the SSR bundle for `/studio`, `/preview/**`, `/api/*`), and the generated
> `dist/server/wrangler.json` is the config that knows about the SSR entrypoint. A plain
> `wrangler deploy` reads the root `wrangler.jsonc` and every SSR route 404s. Workers Builds
> keeps its deploy command in the **Cloudflare dashboard** (Workers & Pages → mas-monograms →
> Settings → Builds), so this cannot be fixed from the repo. The repo's own `npm run deploy`
> and `npm run preview` scripts already pass `-c`. Verified 2026-08-28 that the generated
> config carries the R2 `QUOTE_BACKUP` binding, the compatibility flags and the observability
> setting through from `wrangler.jsonc`, so nothing is lost by deploying from it. It also
> carries `"legacy_env": true`, which is exactly why `wrangler` is pinned to `~4.110.0`:
> 4.126+ rejects that field outright. Tracked in `docs/PENDING.md`.

Because `output: 'static'`, all Sanity reads happen **at build time** in CI. The deployed Worker
serves prebuilt HTML — so content only refreshes when a build runs. Two ways to rebuild after editing
content in Sanity:

1. Push any commit to `main`, or
2. **Sanity webhook → Cloudflare deploy hook (WIRED 2026-10-05).** Publishing in the Studio now
   rebuilds the site; the change is live in about 2 to 3 minutes. Before that date nothing Mary Ann
   published ever reached the live site (no webhook and no deploy hook existed). Setup, if it ever
   needs re-creating:
   - Cloudflare: Workers & Pages > mas-monograms > Settings > Builds > Deploy Hooks: name
     `Sanity content publish`, branch `main`. The hook URL is private (it only triggers builds).
   - Sanity (manage.sanity.io > project xp3elugr > API > Webhooks): name `Rebuild live site`,
     dataset `production`, POST to the hook URL, trigger on Create, Update and Delete, drafts and
     versions OFF, filter (deny-list, so new types are covered automatically):
     `!(_id in path("drafts.**")) && !(_type in ["media.tag", "sanity.imageAsset", "sanity.fileAsset", "sanity.assetSourceData", "sanity.previewUrlSecret"])`.
   - Test: no-change republish of any published document, then watch Cloudflare > Deployments (or
     the Workers Builds API): a build with no commit attached appears within seconds. Cloudflare
     drops repeat builds triggered in a burst. `sanity hooks list --project-id xp3elugr` shows it.

**The Studio is no longer deployed separately.** Since 2026-08-28 it is embedded in the site
build at **`<site>/studio`** via `@sanity/astro`, so deploying the site deploys the Studio and
it can never drift stale. `studioHost` and `deployment` are deliberately gone from
`sanity.cli.ts` so a stray `npx sanity deploy` cannot recreate the split. The old hosted
`mas-monograms.sanity.studio` is now a stale duplicate pointed at the same production data;
retiring it is in `docs/PENDING.md`.

### GitHub Actions alongside the Cloudflare build (added 2026-08-27)

Cloudflare Workers Builds is what deploys. GitHub Actions is what tells you the
push was safe, and what keeps a copy of the content:

| Workflow            | When                                                                                                | What it does                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`            | push to `main`, every PR                                                                            | install, typegen, **fail on stale `src/lib/sanity.types.ts`**, lint, Astro build (the embedded Studio builds with it), `npm test`                                                                                                                                                                                                                                                                 |
| `lighthouse.yml`    | push to `main` (path-filtered), PRs touching score-moving paths (6-URL sample), weekly cron, manual | Lighthouse over the built `dist/client`; accessibility hard-gated at 1.0                                                                                                                                                                                                                                                                                                                          |
| `sanity-backup.yml` | nightly 07:00 UTC + manual                                                                          | `sanity dataset export production`, encrypted with `BACKUP_PASSPHRASE` (gate skips if the secret is missing), uploaded as a 14-day artifact (full on Mondays and manual runs, documents-only `--raw` other nights; weekly R2 copy for older). **DISABLED in GitHub since 2026-10-03 (Nathan: no backups for MAS; see `docs/PENDING.md` to re-enable).** Restore command is in the workflow footer |
| `uptime.yml`        | hourly + manual                                                                                     | curls `/`, `/pricing`, `/shop-by-item`, `/thread-color-chart` for 200. **Skips until the `SITE_URL` repo variable is set** — repoint that variable at the custom domain after cutover; the workflow never changes                                                                                                                                                                                 |

Both schedules are left **on**: the repo is public, so Actions minutes are free.
The two unset gates are tracked in `docs/PENDING.md`.

---

## Environment variables — the part that bites

There are **two** distinct buckets. Putting a variable in the wrong one is the most common failure.

### Build-time variables (Cloudflare → Worker → Settings → build variables)

Read during `npm run build`. Required for the site to pull content:

| Variable                    | Value                                                         | Secret?                    |
| --------------------------- | ------------------------------------------------------------- | -------------------------- |
| `PUBLIC_SANITY_PROJECT_ID`  | `xp3elugr`                                                    | no                         |
| `PUBLIC_SANITY_DATASET`     | `production`                                                  | no                         |
| `SANITY_API_READ_TOKEN`     | Viewer token from sanity.io/manage                            | **yes**                    |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key                                            | no (embedded in form HTML) |
| `PUBLIC_CF_ANALYTICS_TOKEN` | Web Analytics beacon token (set in Workers Builds 2026-12-14) | no                         |
| `PUBLIC_GA_ID`              | optional (GA4 Measurement ID)                                 | no                         |

**Analytics (GA4 live since 2026-10-04).** `src/components/Analytics.astro` (PORTABLE, rendered from
`BaseLayout.astro`) renders the Cloudflare beacon only when `PUBLIC_CF_ANALYTICS_TOKEN` is set (it is,
as a Workers Builds build variable since 2026-12-14; Web Analytics uses the manual JS snippet, so Cloudflare injects nothing at the edge) and GA4 only when `PUBLIC_GA_ID` matches `G-[A-Z0-9]+`. `PUBLIC_GA_ID` is set to `G-JTX5TMPVQ0`
(GA4 property 557338771, in the Nixon Creative Studio account) as a **build** variable in Cloudflare
Workers Builds; it is inlined at build time, so a runtime variable does nothing. GA4 fires only on
`mas-monograms.com` and `www.`, so localhost and `*.workers.dev` never file hits. It also skips automated browsers (WebDriver, Lighthouse, PageSpeed, GTmetrix; starter PORTS card 96), so our own test sweeps never count as visitors. GA4 sets `_ga`
cookies, and the Privacy page in Sanity (`legalPage` "privacy", mirrored in `scripts/seed-legal.mjs`)
says so; if GA4 is ever removed, change that sentence back. The id is deliberately not in `ci.yml`
(starter PORTS card 54). To check it is alive, look for the id in the live home page HTML. Search
Console: `mas-monograms.com` is a verified Domain property (DNS TXT record in Cloudflare; do not
remove it).

Since 2026-11-06 (starter cards 217 and 218) the site also sends its own GA4 events (a quote request sent, the quote
form seen, email and phone clicks) and the Studio has a Report tool for administrators. The privacy page's
Analytics paragraph gets a sentence derived from `src/config/events.ts` at build time, so it names what is counted
without a change in Sanity. Detail: `docs/agent/analytics.md`.

### Runtime secrets (the Worker's Variables & Secrets, or `wrangler secret put`)

Used by the quote-form Worker and, since 2026-08-28, by the live draft preview at request
time. The preview reads **`SANITY_TOKEN`, falling back to `SANITY_API_READ_TOKEN`**, so if
that read token is already a Worker secret the preview needs no new one. Locally these live
in `.dev.vars` (gitignored; see `.dev.vars.example`), which is a different file from `.env`:
`.env` is build time, `.dev.vars` is runtime.

| Secret                      | Purpose                                              |
| --------------------------- | ---------------------------------------------------- |
| `TURNSTILE_SECRET_KEY`      | Server-side CAPTCHA verification                     |
| `QUOTE_BACKUP` (R2 binding) | Bucket `mas-monograms-quotes` for submission backups |

### Two gotchas baked into `src/lib/sanity.ts` (learned the hard way)

1. **Cloudflare injects build vars into `process.env`, but Vite/Astro only surface `PUBLIC_`-prefixed
   vars via `import.meta.env`.** A non-prefixed secret like `SANITY_API_READ_TOKEN` is therefore
   invisible to `import.meta.env` on the CI server — collections come back empty and the dynamic
   category pages never generate. Fix: each var is read as `import.meta.env.X ?? proc.X`, where `proc`
   is `process.env` guarded to `import.meta.env.SSR` so the browser bundle never references `process`.
2. **A blank / whitespace / quote-wrapped `PUBLIC_SANITY_DATASET` crashes the whole build** at
   prerender with `Datasets can only contain lowercase characters…` (the Sanity client rejects the
   malformed value at construction). Fix: a `clean()` helper trims whitespace and stray quotes, treats
   empty as unset, and the dataset is lowercased.

If the live site shows the fallback hero ("Custom Embroidery") and `/tote-bags` 404s, the build ran
without these build vars — check the CI build log and the build-variable settings.

---

## Design & studio (2026-07-03)

- **Design system:** "Heirloom Coast" (rebranded 2026-07-01) with the "Direction C — The Sampler"
  treatment applied 2026-07-03 (indigo drench hero + CTA band, gold Petemoss script kicker, light
  optical Fraunces, frameless photography, scroll-animation removed). Full detail in `docs/02`.
- **Studio:** rebranded to the Heirloom Coast theme and reworked for Mary Ann — a "Start Here" handbook
  (studioGuide / studioNotes / studioPlaybook singletons, seeded by `scripts/seed-studio-guides.mjs`),
  plain-language field labels, collapsed SEO fields, and a task-first desk ("Photos & products",
  "Business info & contact", "Website pages"). Forms default to the "All fields" tab.
- **Content cleanup:** the `popularCombination` and `testimonial` types and the homepage stats strip
  were removed along with their orphaned fields; residual field values were unset and missing array
  `_key`s backfilled (`scripts/fix-orphan-data.mjs`).

## Content status

All text content is **seeded and live** via `scripts/seed-content.mjs`, sourced verbatim from
docs 01–06. Covered: all 13 page singletons, 8 item categories, 18 fonts, thread-color chart, FAQs,
and 4 complexity-based pricing tiers (rendered "from $X"). Real contact info is set
(`owner@example.com`, `(000) 000-0000`). Real photography has been imported — the hero snapshot
collage, style gallery, and category images are populated.

### Placeholders / follow-ups before launch

- `socialLinks` — confirm the real Facebook / Instagram URLs are set.
- `threadColor` docs are a **common starter set** with approximate hex — replace with real inventory.
- Line-font `styleTag` values were best guesses — review against the real samples.
- Testimonials: the on-site testimonials feature is **off** (no real reviews yet). Collect genuine
  Google/Facebook reviews, then re-enable and add them (see the studio "Grow your studio" guide).
- Remaining image gaps to fill in the Studio: the About-page portrait (`aboutPage.heroImage` — adding
  one flips that hero to a two-column layout automatically), OG/social share images, and previews for
  any fonts still missing one. The Studio flags every missing required image as a validation warning.

---

## Cloudflare zone rules

Set in the dashboard (mas-monograms.com, Rules, Redirect Rules), not in this repo. The API token cannot read them.

1. **www to apex**: `www.mas-monograms.com` 301s to `mas-monograms.com`, query string kept (2026-10-09).
2. **Slashless page paths 301 to trailing slash** (2026-10-26): on `mas-monograms.com`, a GET or HEAD for a path with no trailing slash and no dot 301s to the same path plus `/`, keeping the query string. Without it, Workers static assets answer `/about` with a **307**, which Google treats as temporary, so the slashless URL can stay canonical in Search Console. It skips `/api/`, `/files/`, `/cdn-cgi/`, `/preview` and `/studio`, because those are Worker routes and a 301 would turn a POST into a GET. **If you add a new SSR route prefix, add it to the rule's exclusions.**

---

## Pre-launch checklist

- [ ] Fill the remaining image gaps in the Studio (About portrait, OG/social images, any missing font previews)
- [ ] Confirm social URLs and replace the starter thread-color inventory (contact info + photos already done)
- [ ] Create R2 bucket: `wrangler r2 bucket create mas-monograms-quotes`
- [ ] Set the quote-form runtime secret `TURNSTILE_SECRET_KEY` (`QUOTE_OWNER_EMAIL` is a var in wrangler.jsonc; email uses the `EMAIL` binding)
- [ ] Set Turnstile build var (`PUBLIC_TURNSTILE_SITE_KEY`) + create the Turnstile widget
- [ ] Onboard `mas-monograms.com` under Email Service > Email Sending (dashboard) so the `EMAIL` binding can send
- [ ] Test the quote form end-to-end on a preview deploy (owner + customer email land)
- [x] Wire a Sanity webhook → Cloudflare deploy hook for content-triggered rebuilds (done 2026-10-05)
- [ ] Point `mas-monograms.com` DNS at the Worker; confirm `_redirects` from old Squarespace URLs
- [ ] Final Lighthouse / accessibility pass

## Video files and iPhones (starter card 222)

Cloudflare's asset store ignores `Range`, and Safari on an iPhone expects a 206 for video. So `wrangler.jsonc` names `src/worker.ts` as `main` and sends `/*.mp4` and `/*.webm` to it first, and `src/lib/video-ranges.ts` answers with the requested bytes. Every other asset skips the Worker, and every other request goes to Astro's own `handle()`. To check a clip: `curl -s -o /dev/null -D - -H 'Range: bytes=0-1' <clip url>` says `206 Partial Content`. Test locally with `npm run preview` (workerd); other local servers handle ranges themselves and hide the bug.
