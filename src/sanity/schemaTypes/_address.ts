// Foundation, edit with care
// =============================================================================
// The rule every web address box follows: small letters, numbers and dashes
// =============================================================================
// Generate always makes one that passes. Typing by hand could put a space or a
// capital in, and an address with a space can stop a whole site from deploying once
// it reaches the redirect list (it did on a sibling site, 2026-12-19).
//
// An address that is already live and breaks the rule may stay: it gets a note, not a
// red message, until somebody changes it. Use both in a slug field's validation:
//
//     validation: (Rule) => [Rule.custom(newAddress), Rule.custom(liveAddress).warning()],
// =============================================================================

export const ADDRESS_HINT = 'Use only small letters, numbers and dashes, with no spaces.';

const CLEAN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** True for an empty box too: "required" has its own message. */
export const isCleanAddress = (value: string | undefined): boolean => !value || CLEAN.test(value);

interface Slug {
  current?: string;
}
interface Context {
  document?: { _id?: string };
  getClient: (o: { apiVersion: string }) => {
    fetch: <T>(query: string, params: Record<string, string>) => Promise<T>;
  };
}

/** Is this exact address already on the website? */
async function isLive(current: string, context: Context): Promise<boolean> {
  const id = (context.document?._id ?? '').replace(/^drafts\./, '');
  if (!id) return false;
  const live = await context
    .getClient({ apiVersion: '2024-01-01' })
    .fetch<string | null>('*[_id == $id][0].slug.current', { id });
  return live === current;
}

/** Stops Publish for a new or changed address that breaks the rule. */
export async function newAddress(slug: Slug | undefined, context: Context): Promise<true | string> {
  if (!slug?.current || isCleanAddress(slug.current)) return true;
  return (await isLive(slug.current, context)) ? true : ADDRESS_HINT;
}

/** The note on an address that is already live and breaks the rule. */
export async function liveAddress(
  slug: Slug | undefined,
  context: Context,
): Promise<true | string> {
  if (!slug?.current || isCleanAddress(slug.current)) return true;
  return (await isLive(slug.current, context))
    ? `This address works, so it can stay. If you ever change it: ${ADDRESS_HINT}`
    : true;
}
