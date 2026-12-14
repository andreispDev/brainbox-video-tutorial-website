import { useState } from "react";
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
import { IconCard, IconLink } from "./icons";
import { EmptyState } from "./ui";
import { SubjectIcon } from "./SubjectIcon";
import { Stagger, StaggerItem, Tile3D } from "./motion";

const GROUP_LIMIT = 6;

/** The topic's video thumbnail, or a book-cover tile in the subject's color when there's no video. */
function Thumb({ item, className }) {
  const src = thumbOf(item);
  const subject = subjectOf(item);
  if (src)
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        width="320"
        height="180"
        className={`thumb-zoom object-cover ${className}`}
        style={{ backgroundColor: "var(--tint)" }}
      />
    );
  return (
    <div className={`flex flex-col justify-between p-3 ${className}`} style={{ backgroundColor: "var(--tint)" }} aria-hidden="true">
      <Tile3D size={40}>
        <SubjectIcon subject={subject} size={19} />
      </Tile3D>
      <span className="font-display font-bold leading-tight text-[15px]" style={{ color: "var(--ink)" }}>
        {subject}
      </span>
    </div>
  );
}

function NewBadge({ item }) {
  if (!isNew(item)) return null;
  return <span className="badge badge-gold align-middle">New</span>;
}

function Meta({ item, showSubject }) {
  return (
    <p className="text-[13px] flex flex-wrap items-center gap-x-3 gap-y-1" style={{ color: "var(--muted)" }}>
      {showSubject && <span className="badge">{subjectOf(item)}</span>}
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
      type="button"
      className="card card-link lift group w-full h-full text-left overflow-hidden flex flex-col"
    >
      <div className="relative overflow-hidden">
        <Thumb item={item} className="w-full aspect-video" />
        <span className="absolute top-2 left-2">
          <NewBadge item={item} />
        </span>
      </div>
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        <p className="font-display text-[17px] font-bold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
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
      type="button"
      className="card card-link group w-full text-left p-3 sm:p-4 grid grid-cols-[112px_1fr] sm:grid-cols-[176px_1fr] gap-4"
    >
      <Thumb item={item} className="w-full aspect-video rounded-lg self-start" />
      <div className="min-w-0 space-y-1.5">
        <p className="font-display text-[17px] sm:text-[18px] font-bold leading-snug" style={{ color: "var(--ink)" }}>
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
    <Stagger as="div" className={view === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-3"}>
      {items.map((item) => (
        <StaggerItem as="div" key={item.id}>
          <Card item={item} onOpen={onOpen} showSubject={showSubject} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

function Group({ group, view, onOpen, showSubject }) {
  const [open, setOpen] = useState(false);
  const shown = open ? group.items : group.items.slice(0, GROUP_LIMIT);
  const upcoming = group.status === "Upcoming";
  return (
    <section aria-label={group.label || "Topics"} className="cv-auto">
      {group.label && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
          <h2 className="text-[1.35rem] font-extrabold" style={{ color: "var(--ink)" }}>
            {group.label}
          </h2>
          {group.status && <span className={`badge ${upcoming ? "badge-accent" : ""}`}>{group.status}</span>}
          <span className="text-[14px] ms-auto" style={{ color: "var(--muted)" }}>
            {group.items.length} {group.items.length === 1 ? "topic" : "topics"}
          </span>
        </div>
      )}
      <Items items={shown} view={view} onOpen={onOpen} showSubject={showSubject} />
      {group.items.length > GROUP_LIMIT && (
        <button type="button" onClick={() => setOpen((o) => !o)} className="btn btn-secondary btn-sm mt-4">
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
      <h2 id="latest-posts" className="text-[1.35rem] font-extrabold mb-4" style={{ color: "var(--ink)" }}>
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
      <EmptyState icon={<IconCard size={22} />} title="No topics here yet">
        {emptyHint || "New topics will appear here once they're posted."}
      </EmptyState>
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
