---
paths:
  - 'package.json'
  - 'package-lock.json'
  - 'astro.config.mjs'
  - 'wrangler.jsonc'
  - 'worker-configuration.d.ts'
---

# Matched dependency set, adapter pins, deploy command

Loads when you touch package.json, the lockfile, the Astro or wrangler config.
Never bump one of the matched-set packages in isolation.

## Gotchas (dependencies and deploy)

<!-- prettier-ignore-start -->
9. **The Astro / adapter / wrangler / Sanity versions are a MATCHED SET. Do not
   bump one in isolation.** PORTS.md cards 10, 13 and 14 hold the reasons; the
   short version:
   - **Current set since 2026-12-18 (starter PORTS.md card 240); it overrides any older number in this file:** `sanity` and `@sanity/vision` 7.1.0, `@sanity/astro` 4.1.2, `@sanity/client` 8.18.0, `@sanity/ui` 4.4.16, `@sanity/icons` 5.4.1, `@sanity/visual-editing` 6.2.1, `styled-components` 6.7.0, `astro` ^7.5.2, `@astrojs/cloudflare` 14.4.11, `wrangler` ~4.176.0, `typescript` 6. Sanity 7 nests its own `@sanity/ui` 5 alpha under `@sanity/sdk-react`: leave it, and count only the top-level copy. Do not take adapter 15 (new config format) or TypeScript 7 (Astro's checker refuses it).
   - `@astrojs/cloudflare` is pinned exact and `wrangler` tilde (the numbers are in the bullet above and in `package.json`). Bump them together. The older story here (adapter 14.2.4, wrangler `~4.110.0`, a `legacy_env` field that newer wrangler rejected) ended on 2026-09-05: the pins moved on and builds and deploys are green.
   - `react`, `react-dom` and `react-is` are pinned **exact** at 19.3.1 (since 2026-10-18, PORTS.md card 112). A
     mismatch dies inside workerd behind a wall of Miniflare stack frames; the
     real message, `Incompatible React versions`, is buried **above** the
     `MiniflareCoreError`.
   - The Sanity packages are pinned to a set that works **together** (the numbers are in the "Current set" bullet). `@sanity/visual-editing` appears BOTH as a dependency and in `overrides`, and the two must be edited in the same step or npm refuses the whole install with EOVERRIDE.
     Studio code is written against `@sanity/ui` 4: `gap` not
     `space`, `gridTemplateColumns` not `columns`, no `Badge mode`, `Menu*` from
     `@sanity/ui/menu`, `useToast` from `@sanity/ui/toast`, and every icon from its
     own subpath (`import { BellIcon } from '@sanity/icons/Bell'`; the root
     exports none, and `astro check` does NOT catch a root icon import, only
     `astro build` does). That includes `sanity.config.ts` at the repo root, which
     is outside `src/`.
   - **Invariant after any Sanity dependency work:** exactly ONE `@sanity/ui`
     and ONE `@sanity/icons` on disk (`find node_modules -path
     "*@sanity/ui/package.json"`, same for icons), and exactly ONE
     styled-components chunk in the build (`grep -l "errors.md#"
     dist/client/_astro/*.js`; a second hit that is the `polished` library's
     own errors.md link, bundled by `sanity`, is not a second styled-components).
     Verify on DISK, not from install output. Never delete or regenerate the
     lockfile. `react/compiler-runtime` stays in `optimizeDeps.include` in
     `astro.config.mjs`: `@sanity/ui` is excluded from pre-bundling, and without
     the include the dev Studio does not hydrate (`does not provide an export
     named 'c'`); the build cannot show it.
   - **`session: false` in `astro.config.mjs` is load-bearing.** Left on, the
     Cloudflare adapter auto-declares a `SESSION` KV binding in the generated
     config, and a KV binding with no namespace id fails the deploy. This site has
     no login.
   - **`fixSanityDedupeAlias()` in the `vite.plugins` list of `astro.config.mjs` is
     load-bearing on Windows (2026-09-29, starter PORTS.md card 60).**
     `@sanity/astro`'s dev-only `sanity:module-dedupe` plugin aliases `sanity` to
     `require.resolve('sanity/package.json')` with the trailing `/package.json`
     stripped by a forward-slash regex, which a Windows backslash path defeats, so
     `sanity` resolved to its package.json FILE and `npm run dev` died with
     `Build failed with N errors: [MISSING_EXPORT] "X" is not exported by
     "node_modules/sanity/package.json"`. `astro build` never loads the plugin, so
     CI and deploys never saw it. `src/lib/sanity-dedupe-alias.ts` (PORTABLE,
     spec beside it) rewrites the bad alias; it is a no-op off Windows and in
     build. Do not remove it, and do not "fix" this with
     `SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1`: the Studio then fails to hydrate
     (`react-compiler-runtime ... does not provide an export named 'c'`: the
     switch also drops the plugin's pre-bundling of packages the Studio needs).
   - **No `assets.not_found_handling` in `wrangler.jsonc`** (removed 2026-08-28).
     With `404-page` set, Cloudflare answers navigation requests that miss the
     asset store from the static 404 page **without invoking the Worker**, which
     silently 404s every SSR route for real browsers while curl (which sends no
     `Sec-Fetch-*` headers) sees them working.
   - **Astro 7 wanted vite 8.** The `overrides: { "vite": "^7" }` carried since the
     initial commit held vite at 7.3.6 and the build died with "Could not find the
     prerender entry point in the build output", which reads like an Astro bug and
     is really a pinned bundler. The override is gone.
10. **`grep "errors.md#"` over the built chunks is a FALSE-POSITIVE-PRONE check.**
    The family's one-styled-components invariant is usually written as
    `grep -l "errors.md#" dist/client/_astro/*.js` must list ONE file. It lists TWO
    here and always will: `polished` (a Sanity dependency) uses the same
    `errors.md#` filename in its own error URL. The precise check is the
    styled-components-specific path:
    `Select-String -Path "dist\client\_astro\*.js" -Pattern "styled-components/src/utils/errors\.md#" -List`
    which must return exactly one file. Verified 2026-08-28.
11. **`wrangler deploy` must name the generated config.** Use
    `wrangler deploy -c dist/server/wrangler.json`; a plain `wrangler deploy` reads
    the root `wrangler.jsonc`, which knows nothing about the SSR entrypoint, and
    every SSR route 404s. The `deploy` and `preview` scripts already do this.
    **Cloudflare Workers Builds runs its own deploy command from the dashboard**,
    so that setting has to be changed by hand — see `docs/PENDING.md`.
<!-- prettier-ignore-end -->

- **Transitive security pins (PORTS.md cards 214, 220 and 251, 2026-10-31).** The `overrides` block in `package.json` also pins patched copies of packages that a parent fixes at an exact old version (scoped to that parent, same major where possible). Dependabot cannot do this itself. After touching it, `npm ls --all` must exit 0 (plain `npm ls` only checks the top level), and an entry goes once its parent ships the patched pin. Alerts left open on purpose: `extract-zip` and `deepmerge` (no patched release), `zod` 3 and `minimatch` (their parents need a release); reasons are in the card.
