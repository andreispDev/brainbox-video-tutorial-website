// Helpers that turn raw review rows into things a reader understands.
import { thumbnailOf, youtubeIdFrom } from "./youtube.js";

// The five parts of the Civil Service Exam. They always appear as shelves.
export const CSE_SUBJECTS = [
  "Verbal Ability",
  "Analytical Ability",
  "Clerical Ability",
  "Numerical Ability",
  "General Information",
];

const keyOf = (name) =>
  name
    .toLowerCase()
    .replace(/information/g, "info")
    .replace(/\b(ability|abilities|only)\b/g, "")
    .replace(/[^a-z]+/g, " ")
    .trim();

const CANONICAL = new Map(CSE_SUBJECTS.map((s) => [keyOf(s), s]));

/** The subject a topic belongs to. Close spellings ("Analytical", "General Info") map to the official name. */
export const subjectOf = (item) => {
  const raw = (item?.category || item?.subject || item?.title || "Uncategorized").trim();
  return CANONICAL.get(keyOf(raw)) || raw;
};

/** Split a topic into readable lines. Splits on new lines and bullets only, so hyphenated words stay intact. */
export function topicLines(text = "") {
  return String(text)
    .split(/\r?\n|•/)
    .map((l) => l.replace(/^\s*[-*–]\s+/, "").trim())
    .filter(Boolean);
}

export const topicHeadline = (item) =>
  topicLines(item?.topic)[0] || "Untitled topic";

export function scheduleOf(item) {
  const parts = [];
  if (item?.week) parts.push(`Week ${item.week}`);
  if (item?.day_name) parts.push(/^\d+$/.test(String(item.day_name).trim()) ? `Day ${String(item.day_name).trim()}` : item.day_name);
  return parts.join(", ");
}

/** Group reviews by subject → [{ name, items }]. The five CSE subjects come first, even when empty. */
export function shelvesFrom(reviews = []) {
  const map = new Map(CSE_SUBJECTS.map((s) => [s, []]));
  for (const r of reviews) {
    const s = subjectOf(r);
    if (!map.has(s)) map.set(s, []);
    map.get(s).push(r);
  }
  const extra = [...map.keys()].filter((n) => !CSE_SUBJECTS.includes(n)).sort((a, b) => a.localeCompare(b));
  return [...CSE_SUBJECTS, ...extra].map((name) => ({ name, items: map.get(name) }));
}

export function hostOf(url = "") {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

// ---- Dates, thumbnails and grouping for the catalog ----

const DAY_MS = 86_400_000;

/** When a topic was posted, as a Date (null if unknown). */
export function postedOf(item) {
  const d = new Date(item?.created_at);
  return Number.isNaN(d.getTime()) ? null : d;
}

export const postedLabel = (item) =>
  postedOf(item)?.toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Manila" }) ?? "";

/** Posted in the last 7 days. */
export const isNew = (item, now = Date.now()) => {
  const d = postedOf(item);
  return !!d && now - d.getTime() < 7 * DAY_MS;
};

/** Keep topics posted within the last `days` days (0 = any time). */
export const postedWithin = (item, days, now = Date.now()) => {
  if (!days) return true;
  const d = postedOf(item);
  return !!d && now - d.getTime() < days * DAY_MS;
};

const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const monthLabel = (key) =>
  new Date(`${key}-01T00:00:00`).toLocaleDateString("en-PH", { month: "long", year: "numeric" });

/**
 * Sort topics: "newest" / "oldest" by posted date, or "schedule" by week then day.
 */
export function sortTopics(items, order) {
  const num = (v) => (v === null || v === undefined || v === "" ? Infinity : Number(v) || Infinity);
  const time = (r) => postedOf(r)?.getTime() ?? 0;
  const list = [...items];
  if (order === "oldest") return list.sort((a, b) => time(a) - time(b));
  if (order === "schedule") return list.sort((a, b) => num(a.week) - num(b.week) || num(a.day_name) - num(b.day_name));
  return list.sort((a, b) => time(b) - time(a));
}

/**
 * Split topics into labelled groups. `by` is "month" (posted), "week", or "none".
 * Exam grouping lives in seasons.js (seasonsFrom) and is mapped in the catalog.
 */
export function groupTopics(items, by) {
  if (by === "none") return [{ key: "all", label: null, items }];
  const map = new Map();
  for (const r of items) {
    let key, label;
    if (by === "week") {
      key = r.week ? `w${String(r.week).padStart(3, "0")}` : "w999";
      label = r.week ? `Week ${r.week}` : "No week set";
    } else {
      const d = postedOf(r);
      key = d ? monthKey(d) : "none";
      label = d ? monthLabel(key) : "Date unknown";
    }
    if (!map.has(key)) map.set(key, { key, label, items: [] });
    map.get(key).items.push(r);
  }
  return [...map.values()];
}

/** A thumbnail for the topic's study link when it's a YouTube video, else null. */
export function thumbOf(item, size = "mqdefault") {
  const id = youtubeIdFrom(item?.link || "");
  return id ? thumbnailOf(id, size) : null;
}
