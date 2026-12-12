import { useState } from "react";
import { motion } from "framer-motion";
import {
  groupTopics,
  isNew,
  postedLabel,
  scheduleOf,
  subjectOf,
  thumbOf,
  topicHeadline,
  topicLines,
} from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { safeUrl } from "../lib/guard";
import { fadeUp, listStagger } from "../lib/motion";
import { IconCard, IconLink } from "./icons";

const GROUP_LIMIT = 6;
const lift =
  "motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(42,18,20,0.35)]";

/** The topic's video thumbnail, or a book-cover tile in the subject's color when there's no video. */
function Thumb({ item, className }) {
  const src = thumbOf(item);
  const subject = subjectOf(item);
  if (src)
    return (
      <img
        src={src}
        alt={`Video thumbnail for ${topicHeadline(item)}`}
        loading="lazy"
        decoding="async"
        width="320"
        height="180"
        className={`object-cover ${className}`}
        style={{ backgroundColor: "var(--tint)" }}
      />
    );
  const navy = /verbal|general/i.test(subject);
  return (
    <div
      className={`flex items-end p-3 ${className}`}
      style={{ backgroundColor: navy ? "var(--accent-2)" : "var(--accent)", color: "var(--accent-ink)" }}
      aria-hidden="true"
    >
      <span className="font-book font-bold leading-tight text-[15px]">{subject}</span>
    </div>
  );
}

function NewBadge({ item }) {
  if (!isNew(item)) return null;
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-full text-[12px] font-bold align-middle"
      style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
    >
      New
    </span>
  );
}

function Meta({ item, showSubject }) {
  return (
    <p className="text-[14px] flex flex-wrap items-center gap-x-3 gap-y-1" style={{ color: "var(--muted)" }}>
      {showSubject && <span style={{ color: "var(--accent-2)" }}>{subjectOf(item)}</span>}
      {scheduleOf(item) && <span>{scheduleOf(item)}</span>}
      {postedLabel(item) && <span>Posted {postedLabel(item)}</span>}
    </p>
  );
}

/** Grid mode: thumbnail on top, details below. */
function TopicTile({ item, onOpen, showSubject }) {
  return (
    <button
      onClick={() => onOpen(item)}
      className={`group w-full h-full text-left rounded-xl overflow-hidden flex flex-col ${lift}`}
      style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
    >
      <div className="relative">
        <Thumb item={item} className="w-full aspect-video" />
        <span className="absolute top-2 left-2">
          <NewBadge item={item} />
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="font-book text-[18px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
          {topicHeadline(item)}
        </p>
        <div className="mt-auto">
          <Meta item={item} showSubject={showSubject} />
        </div>
      </div>
    </button>
  );
}

/** List mode: small thumbnail on the left, full details on the right. */
function TopicRow({ item, onOpen, showSubject }) {
  const lines = topicLines(item.topic);
  const more = lines.length - 1;
  return (
    <button
      onClick={() => onOpen(item)}
      className={`group w-full text-left rounded-xl p-3 sm:p-4 grid grid-cols-[112px_1fr] sm:grid-cols-[160px_1fr] gap-4 ${lift}`}
      style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
    >
      <Thumb item={item} className="w-full aspect-video rounded-lg self-start" />
      <div className="min-w-0 space-y-1.5">
        <p className="font-book text-[18px] sm:text-[19px] font-semibold leading-snug" style={{ color: "var(--ink)" }}>
          {topicHeadline(item)} <NewBadge item={item} />
        </p>
        {more > 0 && (
          <p className="text-[15px] leading-snug line-clamp-2" style={{ color: "var(--ink-soft)" }}>
            Also covers {lines.slice(1, 3).join("; ")}
            {more > 2 ? `, and ${more - 2} more` : ""}
          </p>
        )}
        <Meta item={item} showSubject={showSubject} />
        {safeUrl(item.link) && !thumbOf(item) && (
          <p className="text-[14px] inline-flex items-center gap-1" style={{ color: "var(--muted)" }}>
            <IconLink size={14} /> Study link
          </p>
        )}
      </div>
    </button>
  );
}

function Items({ items, view, onOpen, showSubject }) {
  const Card = view === "grid" ? TopicTile : TopicRow;
  return (
    <motion.div
      className={view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-3"}
      variants={listStagger}
      initial="hidden"
      animate="show"
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={fadeUp}>
          <Card item={item} onOpen={onOpen} showSubject={showSubject} />
        </motion.div>
      ))}
    </motion.div>
  );
}

function Group({ group, view, onOpen, showSubject }) {
  const [open, setOpen] = useState(false);
  const shown = open ? group.items : group.items.slice(0, GROUP_LIMIT);
  const upcoming = group.status === "Upcoming";
  return (
    <section aria-label={group.label || "Topics"}>
      {group.label && (
        <div
          className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3 mb-4 border-b"
          style={{ borderColor: upcoming ? "var(--accent)" : "var(--line)" }}
        >
          <h2 className="font-book text-2xl font-bold" style={{ color: "var(--ink)" }}>
            {group.label}
          </h2>
          <p className="text-[14px]" style={{ color: "var(--muted)" }}>
            {group.status && (
              <span
                className="inline-block mr-2 px-2.5 py-0.5 rounded-full text-[13px] font-bold"
                style={
                  upcoming
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)" }
                    : { backgroundColor: "var(--tint)", color: "var(--ink-soft)" }
                }
              >
                {group.status}
              </span>
            )}
            {group.items.length} {group.items.length === 1 ? "topic" : "topics"}
          </p>
        </div>
      )}
      <Items items={shown} view={view} onOpen={onOpen} showSubject={showSubject} />
      {group.items.length > GROUP_LIMIT && (
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-4 h-10 px-5 rounded-full text-[15px] font-bold"
          style={{ border: "1px solid var(--line-strong)", color: "var(--accent)" }}
        >
          {open ? "Show fewer" : `Show all ${group.items.length}`}
        </button>
      )}
    </section>
  );
}

/** The newest few posts, shown above the catalog. */
export function LatestPosts({ items, view, onOpen }) {
  if (!items.length) return null;
  return (
    <section className="mb-10" aria-labelledby="latest-posts">
      <h2 id="latest-posts" className="font-book text-2xl font-bold mb-4" style={{ color: "var(--ink)" }}>
        Latest posts
      </h2>
      <Items items={items} view={view} onOpen={onOpen} showSubject />
    </section>
  );
}

/**
 * The catalog. `reviews` arrive filtered and sorted; `groupBy` is
 * "exam" | "month" | "week" | "none"; `view` is "grid" | "list".
 */
export function ReviewList({ reviews = [], onOpen, showSubject = true, emptyHint, groupBy = "exam", view = "grid" }) {
  if (reviews.length === 0) {
    return (
      <div className="rounded-xl py-14 px-6 text-center" style={{ border: "1px dashed var(--line-strong)" }}>
        <span className="inline-block" style={{ color: "var(--muted)" }}>
          <IconCard size={32} />
        </span>
        <p className="font-book text-lg mt-2" style={{ color: "var(--ink)" }}>
          This shelf is empty
        </p>
        <p className="text-[15px] mt-1" style={{ color: "var(--muted)" }}>
          {emptyHint || "New topics will appear here once they're posted."}
        </p>
      </div>
    );
  }

  const groups =
    groupBy === "exam"
      ? seasonsFrom(reviews).map((s) => ({ key: s.exam ?? "next", label: s.label, status: s.status, items: s.videos }))
      : groupTopics(reviews, groupBy);

  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <Group key={g.key} group={g} view={view} onOpen={onOpen} showSubject={showSubject} />
      ))}
    </div>
  );
}
