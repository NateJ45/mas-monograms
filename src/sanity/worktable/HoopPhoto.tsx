// Safe to edit by hand
// =============================================================================
// Her work in a wooden hoop, for the Studio (Home's "Fresh off the hoop", the photo list)
// =============================================================================
// The same rule as the website: a photo marked "No, keep it to the square gallery views"
// (galleryItem.hoopFit) is drawn square on a mount, never cropped to a circle.
// Drawn in worktable.css. Decorative: the words beside it name the photo.
// =============================================================================

/** A cropped copy of an image CDN address, kept on the part she marked as the middle. */
export function hoopPhotoUrl(
  url: string | null | undefined,
  size: number,
  spot?: { x?: number; y?: number } | null,
): string | null {
  if (!url) return null;
  if (!/^https?:/.test(url)) return url;
  const base = `${url.split('?')[0]}?w=${size}&h=${size}&fit=crop&auto=format`;
  return typeof spot?.x === 'number' && typeof spot.y === 'number'
    ? `${base}&crop=focalpoint&fp-x=${spot.x.toFixed(3)}&fp-y=${spot.y.toFixed(3)}`
    : base;
}

export function HoopPhoto({ src, square }: { src: string | null; square?: boolean }) {
  return (
    <span className={square ? 'wt-hoop wt-hoop--square' : 'wt-hoop'} aria-hidden>
      {src ? <img src={src} alt="" loading="lazy" /> : <span className="wt-hoop__cloth" />}
    </span>
  );
}
