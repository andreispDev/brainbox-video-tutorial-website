import { useMemo, useState } from "react";
import { scheduleOf, subjectOf, topicHeadline, topicLines } from "../lib/topics";
import { motion } from "framer-motion";
import { safeUrl } from "../lib/guard";
import { fadeUp, listStagger } from "../lib/motion";
import { IconCard, IconChevronLeft, IconChevronRight, IconLink } from "./icons";

const PAGE_SIZE = 6;

/** A topic rendered as a library catalog card. */
function CatalogCard({ item, onOpen, showSubject }) {
  const lines = topicLines(item.topic);
  const more = lines.length - 1;
  return (
    <button
      onClick={() => onOpen(item)}
      className="group w-full text-left rounded-xl p-4 sm:p-5 grid grid-cols-[64px_1fr] gap-4 motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(42,18,20,0.35)]"
      style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--line-strong)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
    >
      {/* Call number: week / day */}
      <div
        className="rounded-lg py-2 flex flex-col items-center justify-center text-center self-start"
        style={{ backgroundColor: "var(--tint)" }}
      >
        <span className="text-[12px]" style={{ color: "var(--muted)" }}>
          {item.week ? "Week" : "Day"}
        </span>
        <span className="font-book text-xl font-bold leading-none mt-0.5" style={{ color: "var(--accent)" }}>
          {item.week || item.day_name?.slice(0, 3) || "–"}
        </span>
      </div>

      <div className="min-w-0">
        <p className="font-book text-[19px] font-semibold leading-snug" style={{ color: "var(--ink)" }}>
          {topicHeadline(item)}
        </p>
        {more > 0 && (
          <p className="mt-1 text-[15px] leading-snug line-clamp-2" style={{ color: "var(--ink-soft)" }}>
            Also covers {lines.slice(1, 3).join("; ")}
            {more > 2 ? `, and ${more - 2} more` : ""}
          </p>
        )}
        <p className="mt-2.5 text-[14px] flex flex-wrap items-center gap-x-3 gap-y-1" style={{ color: "var(--muted)" }}>
          {showSubject && <span style={{ color: "var(--accent-2)" }}>{subjectOf(item)}</span>}
          {scheduleOf(item) && <span>{scheduleOf(item)}</span>}
          {safeUrl(item.link) && (
            <span className="inline-flex items-center gap-1">
              <IconLink size={14} /> Study link
            </span>
          )}
        </p>
      </div>
    </button>
  );
}

export function ReviewList({ reviews = [], onOpen, onAdd, showSubject = true, emptyHint }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (current - 1) * PAGE_SIZE;
    return reviews.slice(start, start + PAGE_SIZE);
  }, [reviews, current]);

  if (reviews.length === 0) {
    return (
      <div
        className="rounded-xl py-14 px-6 text-center"
        style={{ border: "1px dashed var(--line-strong)" }}
      >
        <span className="inline-block" style={{ color: "var(--muted)" }}>
          <IconCard size={32} />
        </span>
        <p className="font-book text-lg mt-2" style={{ color: "var(--ink)" }}>
          This shelf is empty
        </p>
        <p className="text-[15px] mt-1" style={{ color: "var(--muted)" }}>
          {emptyHint || "Add a topic to start filling it."}
        </p>
        {onAdd && (
          <button
            onClick={onAdd}
            className="mt-4 h-10 px-5 rounded-full text-[15px] font-bold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
          >
            Add a topic
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <motion.div key={current} className="grid gap-3" variants={listStagger} initial="hidden" animate="show">
        {paginated.map((item) => (
          <motion.div key={item.id} variants={fadeUp}>
            <CatalogCard item={item} onOpen={onOpen} showSubject={showSubject} />
          </motion.div>
        ))}
      </motion.div>

      {totalPages > 1 && (
        <nav className="flex items-center justify-between mt-5" aria-label="Pages">
          <span className="text-[14px]" style={{ color: "var(--muted)" }}>
            Showing {(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, reviews.length)} of{" "}
            {reviews.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
              aria-label="Previous page"
              className="w-9 h-9 rounded-full flex items-center justify-center disabled:opacity-30"
              style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
            >
              <IconChevronLeft size={16} />
            </button>
            <span className="text-[14px] tabular-nums px-2" style={{ color: "var(--ink)" }}>
              {current} / {totalPages}
            </span>
            <button
              disabled={current === totalPages}
              onClick={() => setPage(current + 1)}
              aria-label="Next page"
              className="w-9 h-9 rounded-full flex items-center justify-center disabled:opacity-30"
              style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
            >
              <IconChevronRight size={16} />
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
