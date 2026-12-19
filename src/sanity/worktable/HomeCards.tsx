// Safe to edit by hand
// =============================================================================
// Her own cards on the Studio's Home: Fresh off the hoop, Coming up, Your pages
// =============================================================================
// The shared Home (src/sanity/interface/home/) draws the rest. These three read the published
// content with her own sign-in and write nothing. Placed in src/sanity/studioInterface.config.ts
// (home.cards). Styles: worktable.css, on top of the shared card and row classes.
// =============================================================================
import { useEffect, useState, type ReactNode } from 'react';
import { useClient } from 'sanity';
import { API_VERSION, useStudioLink } from '../kit/shared';
import { PagesMap } from '../kit/HomeCards';
import { kitConfig } from '../kit.config';
import { EmptyState, Skeleton } from '../interface/ui/EmptyState';
import { TonePill } from '../interface/ui/status';
import { comingUp, type ComingSource } from '../../lib/worktable';
import { DESK, type StudioTarget } from '../studioTargets';
import { HoopPhoto, hoopPhotoUrl } from './HoopPhoto';

const LIVE = '!(_id in path("drafts.**")) && !(_id in path("versions.**"))';

/** One read when Home opens, and again after the window comes back to the front. */
function useRead<T>(query: string): { data: T | null; failed: boolean } {
  const client = useClient({ apiVersion: API_VERSION });
  const [state, setState] = useState<{ data: T | null; failed: boolean }>({
    data: null,
    failed: false,
  });
  useEffect(() => {
    let live = true;
    const read = () =>
      client.fetch<T>(query).then(
        (data) => live && setState({ data, failed: false }),
        () => live && setState((s) => ({ ...s, failed: s.data === null })),
      );
    void read();
    window.addEventListener('focus', read);
    return () => {
      live = false;
      window.removeEventListener('focus', read);
    };
  }, [client, query]);
  return state;
}

function Go({
  target,
  className,
  children,
}: {
  target: StudioTarget;
  className?: string;
  children: ReactNode;
}) {
  const link = useStudioLink()(target);
  return (
    <a className={className ?? 'ahm-link'} href={link.href} onClick={link.onClick}>
      {children}
    </a>
  );
}

function WorkCard({
  title,
  tour,
  more,
  children,
}: {
  title: string;
  tour: string;
  more?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="asu-card wt-card" aria-label={title} data-tour={tour}>
      <header className="ahm-card__head">
        <h2 className="ahm-card__title">{title}</h2>
        {more}
      </header>
      {children}
    </section>
  );
}

// ── Fresh off the hoop ────────────────────────────────────────────────────────

interface FreshPhoto {
  _id: string;
  name: string | null;
  square: boolean;
  url: string | null;
  spot: { x?: number; y?: number } | null;
}

const FRESH = `*[_type == "galleryItem" && ${LIVE} && defined(image.asset)] | order(_createdAt desc)[0...4]{
  _id, "name": coalesce(image.alt, image.caption), "square": hoopFit == "poor",
  "url": image.asset->url, "spot": image.hotspot{x, y}
}`;

/** Her last four photos, and an empty hoop waiting for the next one. */
export function FreshOffTheHoop() {
  const { data, failed } = useRead<FreshPhoto[]>(FRESH);
  return (
    <WorkCard
      title="Fresh off the hoop"
      tour="home-fresh"
      more={<Go target={{ pane: DESK.photos }}>All my photos</Go>}
    >
      {failed ? (
        <p className="ahm-calm">Your photos could not load just now.</p>
      ) : data === null ? (
        <Skeleton lines={2} label="Loading your latest photos" />
      ) : (
        <ul className="wt-fresh">
          {data.map((p) => (
            <li key={p._id}>
              <Go target={{ doc: p._id, type: 'galleryItem' }} className="wt-fresh__link">
                <HoopPhoto src={hoopPhotoUrl(p.url, 280, p.spot)} square={p.square} />
                <span className="wt-fresh__name">
                  {p.name?.trim() || 'A photo that needs a few words'}
                </span>
              </Go>
            </li>
          ))}
          <li>
            <Go
              target={{ create: 'galleryItem', template: 'new-photo' }}
              className="wt-fresh__link wt-fresh__link--add"
            >
              <HoopPhoto src={null} />
              <span className="wt-fresh__name">Add one</span>
            </Go>
          </li>
        </ul>
      )}
    </WorkCard>
  );
}

// ── Coming up ─────────────────────────────────────────────────────────────────

const COMING = `{
  "notices": *[_type == "announcement" && ${LIVE} && enabled != false]{
    _id, "name": coalesce(internalTitle, message), startDate, endDate
  },
  "seasons": *[_type == "collection" && ${LIVE} && defined(orderBy) && orderBy != ""]{
    _id, name, orderBy
  }
}`;

/** Notices starting or coming down, and the order-by words on her season pages. */
export function ComingUpCard() {
  const { data, failed } = useRead<ComingSource>(COMING);
  const rows = data ? comingUp(data, Date.now()) : [];
  return (
    <WorkCard
      title="Coming up"
      tour="home-coming-up"
      more={<Go target={{ pane: DESK.notices }}>My notices</Go>}
    >
      {failed ? (
        <p className="ahm-calm">The dates could not load just now.</p>
      ) : data === null ? (
        <Skeleton lines={2} rows label="Loading what is coming up" />
      ) : rows.length === 0 ? (
        <EmptyState
          icon="publishing"
          title="No dates coming up"
          action={
            <Go
              target={{ pane: `${DESK.notices};${DESK.startNotice}` }}
              className="ahm-btn ahm-btn--small"
            >
              Put up a notice
            </Go>
          }
        >
          Christmas, Mother&apos;s Day and wedding season are good times for an order deadline.
        </EmptyState>
      ) : (
        <ul className="ahm-list">
          {rows.map((r) => (
            <li key={r.id} className="ahm-row">
              <span className="ahm-row__words">
                <Go target={{ doc: r.id, type: r.type }} className="ahm-row__title ahm-row__hit">
                  {r.name}
                </Go>
                <span className="ahm-row__meta">{r.when}</span>
              </span>
              <TonePill
                tone={r.showing ? 'ok' : 'info'}
                label={r.type === 'collection' ? 'Season' : r.showing ? 'Showing' : 'Coming up'}
                style={{ flex: 'none' }}
              />
            </li>
          ))}
        </ul>
      )}
    </WorkCard>
  );
}

// ── Your pages ────────────────────────────────────────────────────────────────

/** Every page, list and tool link of the old Home, folded: the menu holds them all now. */
export function YourPagesCard() {
  return (
    <details className="wt-pages" data-tour="home-my-pages">
      <summary>Your pages: every page, list and tool, one press each</summary>
      <PagesMap groups={kitConfig.pages ?? []} />
    </details>
  );
}
