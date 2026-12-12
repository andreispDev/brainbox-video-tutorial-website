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

export function RecentShelf({ recent, reviews, onOpen, onClear }) {
  const items = recent
    .map((r) => ({ ...r, item: reviews.find((x) => x.id === r.id) }))
    .filter((r) => r.item);

  if (!items.length) return null;

  return (
    <section aria-labelledby="recent-title" className="mb-7">
      <div className="flex items-center justify-between mb-2.5">
        <h2
          id="recent-title"
          className="flex items-center gap-2 font-book text-lg font-bold"
          style={{ color: "var(--ink)" }}
        >
          <span style={{ color: "var(--muted)" }}>
            <IconClock size={17} />
          </span>
          Recently opened
        </h2>
        <button
          onClick={onClear}
          className="text-[14px] underline underline-offset-2"
          style={{ color: "var(--muted)" }}
        >
          Clear
        </button>
      </div>
      <ul className="flex gap-2.5 overflow-x-auto pb-1 -mx-5 px-5 lg:mx-0 lg:px-0 snap-x">
        {items.map(({ id, at, item }) => (
          <li key={id} className="snap-start shrink-0 w-[220px]">
            <button
              onClick={() => onOpen(item)}
              className="w-full h-full text-left rounded-xl px-4 py-3"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--line)",
                borderLeft: "3px solid var(--accent-2)",
              }}
            >
              <p className="font-book text-[16px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
                {topicHeadline(item)}
              </p>
              <p className="mt-1 text-[13px]" style={{ color: "var(--muted)" }}>
                {subjectOf(item)}, {ago(at)}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
