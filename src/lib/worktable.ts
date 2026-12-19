// Safe to edit by hand
// =============================================================================
// The pure half of her Studio's own cards and screens (tests: worktable.test.ts)
// =============================================================================
// Kept free of React and Sanity so bare Node can check it. The React half is in
// src/sanity/worktable/.
// =============================================================================

export interface ComingSource {
  notices: { _id: string; name: string | null; startDate?: string; endDate?: string }[];
  seasons: { _id: string; name: string | null; orderBy: string }[];
}

export interface ComingRow {
  id: string;
  type: 'announcement' | 'collection';
  name: string;
  when: string;
  /** On her website right now. */
  showing: boolean;
}

/** Her shop's clock, so "comes down" names the same day wherever the Studio is open. */
export const SHOP_TIME_ZONE = 'America/New_York';

const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: SHOP_TIME_ZONE,
  });
const time = (iso?: string): number | null => {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isNaN(t) ? null : t;
};

/**
 * Home's "Coming up": notices waiting to start (soonest first), notices showing with a day to come
 * down, then the order-by words of her season pages. A notice with no last day is left out: there is
 * no date to look forward to.
 */
export function comingUp(source: ComingSource, now: number, limit = 5): ComingRow[] {
  const notices = source.notices
    .flatMap((n) => {
      const start = time(n.startDate);
      const end = time(n.endDate);
      if (end !== null && end < now) return [];
      const name = n.name?.trim() || 'A notice with no words yet';
      const base = { id: n._id, type: 'announcement' as const, name };
      if (start !== null && start > now)
        return [{ ...base, showing: false, at: start, when: `Goes up ${day(n.startDate!)}` }];
      if (end !== null)
        return [{ ...base, showing: true, at: end, when: `Comes down ${day(n.endDate!)}` }];
      return [];
    })
    .sort((a, b) => a.at - b.at)
    .map(({ at: _at, ...row }) => row);
  const seasons = source.seasons
    // A starting point still in [square brackets] has no date to show yet.
    .filter((s) => !/\[[^\]]+\]/.test(s.orderBy))
    .map((s) => ({
      id: s._id,
      type: 'collection' as const,
      name: s.name?.trim() || 'A season page with no name yet',
      when: s.orderBy,
      showing: true,
    }));
  return [...notices, ...seasons].slice(0, limit);
}
