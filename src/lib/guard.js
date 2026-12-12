// Link safety helper.

/** Returns the link only if it is a real http(s) URL, so `javascript:` links can never be rendered. */
export function safeUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value).trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}
