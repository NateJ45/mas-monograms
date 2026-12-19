// Safe to edit by hand
// An empty hoop, its cloth waiting, for the Studio's empty lists and calm moments: the same hoop as
// Home's "Add one" (worktable.css). Decorative: the words beside it say it all.
import { HoopPhoto } from './HoopPhoto';

export function EmptyHoop() {
  return (
    <span className="wt-emptyhoop">
      <HoopPhoto src={null} />
    </span>
  );
}
