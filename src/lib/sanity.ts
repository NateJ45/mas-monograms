// Foundation, edit with care
// Sanity client + image URL builder. Reads project ID / dataset / API version
// from env at build time. The site is fully prerendered (output: 'static'),
// so all Sanity reads happen at build time in Node, not in the Cloudflare runtime.
//
// Token-based reads (current default):
//   This project's dataset is configured such that anonymous queries are filtered
//   down to a subset of document types (a Sanity-side restriction we couldn't
//   surface in Manage UI — only the page singletons came through anon, every
//   collection returned empty). Passing SANITY_API_READ_TOKEN bypasses the
//   filter and reads the full dataset.
//
//   The client always reads through the API CDN, token or not (2026-09-23):
//   the API CDN has accepted authenticated requests since API version
//   2021-03-25, so there's no need to force the uncached API just because a
//   token is present. See the `useCdn` comment below for why this matters.
//
// Anon fallback:
//   If SANITY_API_READ_TOKEN is missing, the client still constructs and queries
//   work for whatever the API surfaces anonymously. Useful for local-dev sanity
//   checks before the token's been wired into Cloudflare's env vars.
//
// Graceful empty-state:
//   When PUBLIC_SANITY_PROJECT_ID is absent or set to the placeholder string
//   "your-project-id", sanityFetch() short-circuits and returns the provided
//   fallback without making any network call. This lets `npm run build` succeed
//   on a fresh clone with no Sanity project configured — pages render their
//   existing empty-state fallbacks. The populated case (real project ID set)
//   works exactly as before.

import { createClient, type SanityClient } from '@sanity/client';
import { withoutGaps } from './sanity-gaps.ts';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url';

// Build-time config resolution. Read from import.meta.env (local `.env` and
// PUBLIC_-prefixed vars) with a process.env fallback for CI build servers.
// Cloudflare Workers Builds injects configured build variables into process.env,
// but Vite only surfaces PUBLIC_-prefixed vars through import.meta.env — so a
// non-prefixed secret like SANITY_API_READ_TOKEN would otherwise be invisible at
// build time, leaving collections empty and the dynamic category pages ungenerated.
// `proc` is only touched server-side (import.meta.env.SSR) so the browser bundle
// never references `process`.
const proc: Record<string, string | undefined> = import.meta.env.SSR
  ? ((globalThis as any)?.process?.env ?? {})
  : {};

// Normalize env values before they reach the Sanity client. Dashboard-pasted
// build variables routinely carry trailing whitespace, a stray carriage return,
// or accidental surrounding quotes — and an empty value must be treated as unset
// (not "") so the default applies. A malformed dataset like "" or "production "
// makes createClient throw "Datasets can only contain lowercase characters…",
// which crashes the whole build at prerender. clean() defends against all of it.
const clean = (v: unknown): string | undefined => {
  const s = String(v ?? '')
    .trim()
    .replace(/^["']|["']$/g, '')
    .trim();
  return s.length > 0 ? s : undefined;
};

const projectId =
  clean(import.meta.env.PUBLIC_SANITY_PROJECT_ID) ?? clean(proc.PUBLIC_SANITY_PROJECT_ID);
// Sanity datasets are always lowercase, so lowercasing is safe and forgives a
// "Production"-style typo in the dashboard.
const dataset = (
  clean(import.meta.env.PUBLIC_SANITY_DATASET) ??
  clean(proc.PUBLIC_SANITY_DATASET) ??
  'production'
).toLowerCase();
const apiVersion =
  clean(import.meta.env.PUBLIC_SANITY_API_VERSION) ??
  clean(proc.PUBLIC_SANITY_API_VERSION) ??
  '2026-05-01';
const readToken = clean(import.meta.env.SANITY_API_READ_TOKEN) ?? clean(proc.SANITY_API_READ_TOKEN);
const snapshotUrl = clean(import.meta.env.SANITY_SNAPSHOT_URL) ?? clean(proc.SANITY_SNAPSHOT_URL);

/** Returns true when no real Sanity project has been configured. */
const PLACEHOLDER_IDS = new Set(['', 'your-project-id', 'placeholder']);
export const isSanityUnconfigured = !projectId || PLACEHOLDER_IDS.has(projectId.trim());

// Warnings below are scoped to server-only (build + SSR pass) so they don't
// leak into the browser console. The Sanity client module gets imported by
// React components (PortableText, ProjectGallery, etc) for the `urlFor`
// helper, which means the module evaluates client-side too — without this
// guard, every browser session would see the readToken warning, even though
// the token is irrelevant in the browser (it's a server-only env var).
if (import.meta.env.SSR) {
  if (isSanityUnconfigured) {
    // Soft warning — build still succeeds; pages render empty-state fallbacks.
    // Set PUBLIC_SANITY_PROJECT_ID in .env (or Cloudflare → Workers → Variables)
    // to connect a real Sanity project and populate content.
    console.warn(
      '[sanity] PUBLIC_SANITY_PROJECT_ID is not set. Build will succeed with empty content (empty-state fallbacks). Configure it in .env to connect a Sanity project.',
    );
  }

  if (!isSanityUnconfigured && !readToken) {
    // Soft warning — pages still render via fallback copy when the token is missing,
    // but collections (services, testimonials, etc.) won't populate.
    console.warn(
      '[sanity] SANITY_API_READ_TOKEN is not set. Build-time reads will use the anonymous API; collection content (services, testimonials, processSteps, faqs, projects) may render empty. Set it in .env locally and in Cloudflare → Workers → Variables (as Secret) for production builds.',
    );
  }
}

export const client: SanityClient = createClient({
  projectId: projectId || 'unconfigured',
  dataset,
  apiVersion,
  // ALWAYS the CDN (2026-09-23, ported from fbcm 897cec9). This used to be
  // `useCdn: !readToken`, on the belief that the CDN rejects a token; the API
  // CDN has accepted authenticated requests since API version 2021-03-25. With
  // a token in .env every LOCAL build read the uncached API instead: a full
  // build is several hundred queries, and a day of agent-heavy local builds
  // (parity rebuilds, Playwright webServer builds) can burn a monthly quota
  // fast, while CI (no token) stayed on the CDN the whole time. Published
  // reads through the CDN are what a static build wants anyway.
  useCdn: true,
  perspective: 'published',
  ...(readToken ? { token: readToken } : {}),
  // CI builds from a pinned content snapshot served on 127.0.0.1, never the live
  // dataset (PORTS.md card 138, scripts/snapshot.mjs): a client edit in the Studio
  // must not be able to turn CI red. Unset everywhere else, so production builds,
  // dev and scripts read the live dataset exactly as before. Inlined here (not
  // imported from scripts/) because this module also ships to the browser.
  ...(snapshotUrl
    ? { apiHost: snapshotUrl, useProjectHostname: false, useCdn: false, token: undefined }
    : {}),
});

/**
 * Guarded fetch wrapper — the single chokepoint for all Sanity data queries.
 *
 * When Sanity is unconfigured (PUBLIC_SANITY_PROJECT_ID absent or placeholder),
 * returns `fallback` immediately without any network call so the build succeeds
 * with empty-state content. When configured, forwards to `client.fetch` (with
 * two retries). A read that still fails throws in a production build, so the
 * deploy stops; in dev it logs a warning and returns `fallback`.
 *
 * All query helpers in queries.ts route through this function.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T,
): Promise<T> {
  if (isSanityUnconfigured) {
    return fallback;
  }
  try {
    // A link to a deleted document leaves a null in a list; one of those stops a build (card 245).
    return withoutGaps(await fetchWithRetry<T>(query, params));
  } catch (err) {
    // A production build must not quietly ship placeholder content: if Sanity
    // is unreachable or refusing requests (a quota block, an outage), fail the
    // build so the deploy stops and the live site keeps its last good build.
    if (import.meta.env.PROD) {
      throw new Error(`[sanity] fetch failed during a production build: ${String(err)}`);
    }
    console.warn('[sanity] fetch error (returning empty fallback):', err);
    return fallback;
  }
}

// A build makes many reads, and one of them failing on a network blip could
// publish a page as a redirect to /404 (seen on a sibling site, 2026-09-24).
// Two retries, 0.5 s then 1.5 s apart, ride out a blip; a real outage still
// fails after about 2 s and the build stops.
async function fetchWithRetry<T>(query: string, params: Record<string, unknown>): Promise<T> {
  const waits = [500, 1500];
  for (let attempt = 0; ; attempt++) {
    try {
      return await client.fetch<T>(query, params);
    } catch (err) {
      if (attempt >= waits.length) throw err;
      await new Promise((r) => setTimeout(r, waits[attempt]));
    }
  }
}

const builder = createImageUrlBuilder({
  projectId: projectId ?? 'placeholder',
  dataset,
});

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/**
 * Pull intrinsic width + height out of a Sanity image's asset ref.
 * Asset refs follow the pattern `image-{hash}-{W}x{H}-{ext}` (e.g.
 * `image-e05a4e2...-5712x4284-jpg`), so the dimensions can be extracted
 * with a single regex without an extra Sanity query.
 *
 * Returns null when the ref is missing or doesn't match — callers should
 * fall back to letting the browser size the image naturally (with a layout
 * shift) rather than fabricating dimensions.
 *
 * Used by the Portable Text image renderers to set width/height on inline
 * <img> tags, which lets the browser reserve aspect-ratio space before the
 * image loads and eliminates the CLS hit Lighthouse was flagging on
 * project + journal detail pages.
 */
export function parseSanityAssetDimensions(
  source: { asset?: { _ref?: string; _id?: string } } | null | undefined,
): { width: number; height: number } | null {
  const ref = source?.asset?._ref ?? source?.asset?._id;
  if (!ref) return null;
  const m = ref.match(/-(\d+)x(\d+)-[a-z0-9]+$/i);
  if (!m) return null;
  const width = Number(m[1]);
  const height = Number(m[2]);
  if (!width || !height) return null;
  return { width, height };
}
