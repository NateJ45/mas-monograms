// Safe to edit by hand
// =============================================================================
// useGuides: the guides, with "Who to ask" filled in from her own notes
// =============================================================================
// The phone number or email of whoever helps her lives in My notes (studioNotes.helpContact),
// never in this public repo. This reads it once and adds it to the "Ask for help" guide.
// With nothing there (or while it loads) the guide reads fine without it.
// =============================================================================

import { useEffect, useMemo, useState } from 'react';
import { useClient } from 'sanity';
import { guides, type Guide } from '../guides/content';

export const HELP_GUIDE = 'before-asking';

/** The guides with the contact line at the top of "Ask for help". */
export function withHelpContact(all: Guide[], contact: string | null): Guide[] {
  const text = contact?.trim();
  if (!text) return all;
  return all.map((g) =>
    g.slug === HELP_GUIDE
      ? {
          ...g,
          body: [
            { kind: 'callout' as const, tone: 'primary' as const, title: 'Who to ask', text },
            ...g.body,
          ],
        }
      : g,
  );
}

export function useGuides(): Guide[] {
  const client = useClient({ apiVersion: '2024-01-01' });
  const [contact, setContact] = useState<string | null>(null);
  useEffect(() => {
    let on = true;
    client
      .fetch<string | null>('*[_id == "studioNotes"][0].helpContact')
      .then((value) => on && setContact(value))
      .catch(() => {});
    return () => {
      on = false;
    };
  }, [client]);
  return useMemo(() => withHelpContact(guides, contact), [contact]);
}
