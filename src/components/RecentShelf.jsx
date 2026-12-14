import { subjectOf, topicHeadline } from "../lib/topics";
import { IconClock } from "./icons";

function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

/** Topics this visitor opened lately, kept on their device. */
export function RecentShelf({ recent, reviews, onOpen, onClear }) {
  const items = recent.map((r) => ({ ...r, item: reviews.find((x) => x.id === r.id) })).filter((r) => r.item);
  if (!items.length) return null;

  return (
    <section aria-labelledby="recent-title" className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h2 id="recent-title" className="flex items-center gap-2 text-[17px] font-bold" style={{ color: "var(--ink)" }}>
          <span style={{ color: "var(--accent)" }}>
            <IconClock size={17} />
          </span>
          Pick up where you left off
        </h2>
        <button type="button" onClick={onClear} className="btn btn-ghost btn-sm">
          Clear
        </button>
      </div>
      <ul className="flex gap-3 overflow-x-auto pb-1 snap-x [overscroll-behavior-x:contain]">
        {items.map(({ id, at, item }) => (
          <li key={id} className="snap-start shrink-0 w-[240px]">
            <button type="button" onClick={() => onOpen(item)} className="card card-link w-full h-full text-left px-4 py-3">
              <span className="block font-display text-[15px] font-bold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
                {topicHeadline(item)}
              </span>
              <span className="block mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
                {subjectOf(item)}, {ago(at)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
