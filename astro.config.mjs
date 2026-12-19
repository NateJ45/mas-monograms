// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';

import { execSync } from 'node:child_process';
import { fixSanityDedupeAlias } from './src/lib/sanity-dedupe-alias.ts';
import { studioConfigModule } from './src/lib/studio-route.ts';

// The Sanity project id is PUBLIC by design: it ships in every client bundle.
// A build with no .env still succeeds; the Studio then shows a project-not-found
// screen until PUBLIC_SANITY_PROJECT_ID is set (see .env.example).
const SANITY_PROJECT_ID = process.env.PUBLIC_SANITY_PROJECT_ID || 'placeholder-project-id';
const SANITY_DATASET = process.env.PUBLIC_SANITY_DATASET || 'production';

// https://astro.build/config
// The commit this build came from, for /build-info.json (Studio kit, starter
// PORTS.md card 106). Read HERE, in Node, because the route prerenders inside
// workerd, where the build machine's environment is not visible. Cloudflare
// Workers Builds sets WORKERS_CI_COMMIT_SHA, GitHub Actions GITHUB_SHA; a local
// build asks git; no git gives null.
const BUILD_COMMIT = (() => {
  const sha = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA;
  if (sha) return sha.slice(0, 7);
  try {
    return execSync('git rev-parse --short=7 HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
  } catch {
    return null;
  }
})();

export default defineConfig({
  site: 'https://mas-monograms.com',
  output: 'static',
  // Canonical tags and the sitemap use /about/, so every internal link ends in a slash
  // too (src/lib/internal-href.ts). Without this Cloudflare 307s every slashless link.
  trailingSlash: 'always',
  // 2026-08-28 (Astro 7 / adapter 14 upgrade): there is no login and no gated
  // area on this site, so opt out of sessions. Left on, @astrojs/cloudflare v14
  // auto-declares a "SESSION" KV binding in the generated
  // dist/server/wrangler.json, and a KV binding with no namespace id fails the
  // deploy. If a gated area is ever added, turn this back on and create the
  // namespace deliberately.
  session: false,
  // `imageService: 'compile'` tells @astrojs/cloudflare to process images
  // with Sharp at build time and ship plain static files — no Cloudflare
  // Images runtime, no per-transform fees, no Workers binding required.
  // The adapter's default would otherwise wire up the IMAGES binding which
  // is meant for SSR sites that want on-demand transforms (we don't).
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [
    // Embedded Sanity Studio at /studio (added 2026-08-28, PORTS.md card 10).
    // This is now the ONE studio: it rebuilds with every deploy, so it can never
    // drift stale the way the old hosted mas-monograms.sanity.studio deploy did.
    // The config it loads is the repo-root sanity.config.ts.
    //
    // NO studioBasePath (starter PORTS.md card 120, 2026-10-18): the site owns
    // the /studio page (src/pages/studio/index.astro: her site's name in the
    // tab, the Hoop Seal icons and a branded splash). Setting studioBasePath
    // would also inject Sanity's own page at /studio. studioConfigModule() in
    // vite.plugins below serves the Studio its config instead, exactly as the
    // integration did (hash history, basePath "/"), so deep links like
    // /studio/#/structure/... are unchanged.
    sanity({
      projectId: SANITY_PROJECT_ID,
      dataset: SANITY_DATASET,
      useCdn: false,
    }),
    // /thank-you is noindex (post-submission confirmation), so keep it out of
    // the sitemap too — otherwise we'd be advertising a page we tell crawlers to
    // skip. /studio and /preview are Studio plumbing (SSR, noindex); the sitemap
    // only walks prerendered routes so they are mostly excluded already, but the
    // filter makes it explicit and future-proof. /styleguide is the noindex design wall.
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/thank-you') &&
        !page.includes('/studio') &&
        !page.includes('/styleguide') &&
        !page.includes('/preview'),
    }),
    react(),
  ],
  vite: {
    // fixSanityDedupeAlias() repairs @sanity/astro's dev-only alias, which is
    // broken on Windows (it points `sanity` at a package.json FILE, so `astro
    // dev` dies with MISSING_EXPORT). It does nothing in `astro build` and on
    // macOS/Linux. Do not delete it, and do not "fix" this with
    // SANITY_ASTRO_DISABLE_MODULE_DEDUPE=1 (the Studio then fails to hydrate).
    // Full story: src/lib/sanity-dedupe-alias.ts and starter PORTS.md card 60.
    // studioConfigModule(): the `sanity:studio` module for /studio (see above).
    plugins: [tailwindcss(), fixSanityDedupeAlias(), studioConfigModule()],
    // The commit this build came from, for /build-info.json (Studio Home's
    // "Is it live?" and the status line, starter card 106).
    define: { __NCS_BUILD_COMMIT__: JSON.stringify(BUILD_COMMIT) },
    // @sanity/ui ships an ESM build that Vite's dependency pre-bundler
    // mis-scans on this stack (MISSING_EXPORT errors for styled-components).
    // Excluding it from pre-bundling matches the starter's working config; it is
    // still bundled correctly by `astro build`.
    //
    // Deliberately NO custom chunking here. An `advancedChunks` group forcing
    // styled-components + @sanity/ui into one chunk was tried in presacademy on
    // 2026-08-26 (chasing a theming crash) and made things worse: merging those
    // modules changes evaluation order and broke @sanity/ui's theme init,
    // surfacing as "TypeError: Cannot read properties of undefined (reading
    // 'v2')" from inside styled-components' generateAndInjectStyles. Leave the
    // bundler's default chunking alone.
    // (Sanity phase 2, PORTS.md card 103). @sanity/ui 4 is compiled with the
    // React Compiler and imports React's own CommonJS `react/compiler-runtime`.
    // An excluded package's imports are served raw, so without this the dev
    // Studio fails to hydrate with "react/compiler-runtime.js does not provide
    // an export named 'c'". @sanity/astro only includes the older
    // `react-compiler-runtime` package. Dev only; `astro build` is unaffected.
    optimizeDeps: {
      exclude: ['@sanity/ui', 'styled-components'],
      include: ['react/compiler-runtime'],
    },
    // -----------------------------------------------------------------------
    // ONE module instance per package
    // -----------------------------------------------------------------------
    // The studio now lives in this package (the nested studio/ package was
    // folded in 2026-08-28), so there is only one node_modules tree and this is
    // belt-and-braces rather than the load-bearing fix it was in presacademy.
    // Keep it anyway: it is cheap, and it protects against anything adding a
    // second resolution root. Two instances of styled-components means two React
    // contexts, and the ThemeProvider mounted by one is invisible to useTheme in
    // the other, which kills the signed-in Studio while leaving the login screen
    // (core code only) working.
    //
    // @sanity/icons is deliberately NOT here: sanity core wants v5 while
    // @sanity/ui v3 wants v3.8, and icons are stateless SVG components with no
    // React context, so two instances are harmless. Deduping them broke the
    // build elsewhere in the family (CogIcon is gone in v5).
    //
    // Verify after any Sanity dependency work:
    //   grep -l "errors.md#" dist/client/_astro/*.js   # must list ONE file
    resolve: {
      dedupe: [
        'react',
        'react-dom',
        'react-is',
        'styled-components',
        '@sanity/ui',
        '@sanity/client',
        'sanity',
        'rxjs',
      ],
    },
  },
  // NOTE: A previous attempt at `security.csp` shipped a hash-based CSP
  // meta tag. It got past Lighthouse's csp-xss check on paper, but Astro
  // missed at least one runtime-generated inline script (probably from
  // ClientRouter view-transitions) and one inline style, which the browser
  // then blocked — breaking theme bootstrap and various islands. The
  // current `public/_headers` carries a `frame-ancestors` CSP for the
  // Sanity iframe-pane preview, which is enough for the actual security
  // surface. Re-enabling a full CSP needs an audit of every inline script
  // (incl. ClientRouter's runtime scripts), or a switch to a nonce-based
  // SSR strategy. Not worth chasing for the cookie/csp-xss informational
  // warnings — our Lighthouse runs already score Best Practices 100.
});
