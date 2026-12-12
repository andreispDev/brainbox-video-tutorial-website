// Helpers that turn raw review rows into things a reader understands.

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
  if (item?.day_name) parts.push(item.day_name);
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
