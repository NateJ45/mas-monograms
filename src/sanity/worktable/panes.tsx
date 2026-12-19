// Safe to edit by hand
// =============================================================================
// A small screen of her own inside "Edit my content"
// =============================================================================
//   PagesBoard     "Pages on my website": every page as a card, with its address and whether a
//                  change is waiting. The folder opens on it (content.homes in
//                  src/sanity/studioInterface.config.ts).
//
// data-si-collection is the shared interface's marker: with it open on a wide screen the
// folder list beside it steps aside, as it does for a table.
// =============================================================================
import { useEffect, useState, type ReactNode } from 'react';
import { useClient, useSchema } from 'sanity';
import { API_VERSION, useStudioLink } from '../kit/shared';
import { KitScope } from '../kit/ui';
import { StatusPill } from '../interface/ui/status';
import { deskTypeIcon } from '../interface/shell/deskIcons';
import { DESK, type StudioTarget } from '../studioTargets';
import { pathForDoc } from '../urls';

function Screen({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <KitScope>
      <div className="wt-screen" data-si-collection="">
        <h1 className="wt-screen__title">{title}</h1>
        <p className="wt-screen__lead">{lead}</p>
        {children}
      </div>
    </KitScope>
  );
}

function CardLink({
  target,
  icon,
  title,
  detail,
  after,
}: {
  target: StudioTarget;
  icon?: ReactNode;
  title: string;
  detail?: string;
  after?: ReactNode;
}) {
  const link = useStudioLink()(target);
  return (
    <a className="wt-pick" href={link.href} onClick={link.onClick}>
      {icon ? (
        <span className="wt-pick__icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <span className="wt-pick__words">
        <span className="wt-pick__title">{title}</span>
        {detail ? <span className="wt-pick__detail">{detail}</span> : null}
      </span>
      {after}
    </a>
  );
}

// ── Pages on my website ───────────────────────────────────────────────────────

/** Her pages, grouped the way the desk has had them since 2026-10-05. */
const GROUPS: { title: string; types: string[] }[] = [
  {
    title: 'Main pages',
    types: [
      'homePage',
      'shopIndexPage',
      'styleGalleryPage',
      'pricingPage',
      'howItWorksPage',
      'aboutPage',
      'requestAQuotePage',
    ],
  },
  {
    title: 'Guides for your customers',
    types: ['fontGuidePage', 'threadChartPage', 'atelierSettings'],
  },
  { title: 'Clearance', types: ['clearancePage'] },
  { title: 'Pages people see now and then', types: ['thankYouPage', 'notFoundPage'] },
];

export function PagesBoard() {
  const client = useClient({ apiVersion: API_VERSION });
  const schema = useSchema();
  const [waiting, setWaiting] = useState<string[]>([]);
  useEffect(() => {
    let live = true;
    const ids = GROUPS.flatMap((g) => g.types.map((t) => `drafts.${t}`));
    client
      .fetch<string[]>('*[_id in $ids]._type', { ids }, { perspective: 'raw' })
      .then((types) => live && setWaiting(types))
      // The cards still open without it; they only lose the "changes" mark.
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [client]);
  return (
    <Screen
      title="Pages on my website"
      lead="Pick a page to change its words and photos. To see it as you type, use Edit on the page in the menu."
    >
      {GROUPS.map((g) => (
        <section key={g.title} className="wt-group" aria-label={g.title}>
          <h2 className="wt-group__title">{g.title}</h2>
          <div className="wt-picks">
            {g.types.map((type) => {
              const Icon = deskTypeIcon(type);
              return (
                <CardLink
                  key={type}
                  target={{ pane: `${DESK.pages};${type}` }}
                  icon={<Icon />}
                  title={schema.get(type)?.title ?? type}
                  detail={pathForDoc(type, {}) ?? 'The words around the live monogram'}
                  after={waiting.includes(type) ? <StatusPill state="changes" /> : null}
                />
              );
            })}
            {g.title === 'Pages people see now and then' ? (
              <CardLink
                target={{ pane: `${DESK.pages};${DESK.legal};legalPage` }}
                icon={(() => {
                  const Icon = deskTypeIcon('legalPage');
                  return <Icon />;
                })()}
                title="Privacy, terms and other legal pages"
                detail="Adding a new one is a job for Nathan."
              />
            ) : null}
          </div>
        </section>
      ))}
    </Screen>
  );
}
