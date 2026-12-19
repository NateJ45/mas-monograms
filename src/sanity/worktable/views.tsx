// Safe to edit by hand
// =============================================================================
// Her lists as pictures: photos in hoops, font samples, thread swatches
// =============================================================================
// She knows a piece by how it looks, so these three lists open as pictures, with "List" one press
// away for ticking several at once. The shared table (src/sanity/interface/collections/) hands over
// the rows on screen, already searched, sorted and filtered, and a link that opens one.
// Wired in src/sanity/studioInterface.config.ts (content.collections.<type>.view).
// =============================================================================
import type { CollectionRow, CollectionViewProps } from '../../lib/studio-collections';
import { StatusPill } from '../interface/ui/status';
import { HoopPhoto, hoopPhotoUrl } from './HoopPhoto';

/** Only what is not simply on the website needs saying: a wall of "Live" pills says nothing. */
function State({ row }: { row: CollectionRow }) {
  return row.state === 'live' ? null : <StatusPill state={row.state} />;
}

/** "Photos of my work": the website's hoop wall, at the size of a worktable. */
export function HoopWall({ rows, renderLink }: CollectionViewProps) {
  return (
    <ul className="wt-wall" data-tour="table-rows">
      {rows.map((r) => (
        <li key={r.id} className="wt-wall__item">
          <HoopPhoto src={hoopPhotoUrl(r.thumb, 360)} square={r.marks?.square === true} />
          {renderLink(r, r.title, 'wt-wall__name')}
          <span className="wt-wall__meta">
            {r.extra}
            <State row={r} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** "Embroidery fonts": each sample wide enough to read the lettering. */
export function FontSamples({ rows, renderLink }: CollectionViewProps) {
  return (
    <ul className="wt-samples" data-tour="table-rows">
      {rows.map((r) => (
        <li key={r.id} className="wt-sample">
          <span className="wt-sample__pic" aria-hidden>
            {r.thumb ? (
              <img
                src={
                  /^https?:/.test(r.thumb) ? `${r.thumb.split('?')[0]}?w=640&auto=format` : r.thumb
                }
                alt=""
                loading="lazy"
              />
            ) : null}
          </span>
          {renderLink(r, r.title, 'wt-sample__name')}
          <span className="wt-wall__meta">
            {r.extra}
            <State row={r} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** "Thread colors": a swatch card, the way the thread maker sells them. */
export function ThreadCard({ rows, renderLink }: CollectionViewProps) {
  return (
    <ul className="wt-threads" data-tour="table-rows">
      {rows.map((r) => (
        <li key={r.id} className="wt-thread">
          <span className="wt-thread__chip" aria-hidden>
            {r.thumb ? <img src={r.thumb} alt="" loading="lazy" /> : null}
          </span>
          <span className="wt-thread__words">
            {renderLink(r, r.title, 'wt-thread__name')}
            <span className="wt-wall__meta">
              {r.extra}
              <State row={r} />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
