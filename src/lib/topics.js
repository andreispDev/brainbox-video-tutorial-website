// Helpers that turn raw review rows into things a reader understands.

export const subjectOf = (item) =>
  (item?.category || item?.subject || item?.title || "Uncategorized").trim();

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

/** Group reviews by subject → [{ name, items }] sorted by name. */
export function shelvesFrom(reviews = []) {
  const map = new Map();
  for (const r of reviews) {
    const s = subjectOf(r);
    if (!map.has(s)) map.set(s, []);
    map.get(s).push(r);
  }
  return [...map.entries()]
    .map(([name, items]) => ({ name, items }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function hostOf(url = "") {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
