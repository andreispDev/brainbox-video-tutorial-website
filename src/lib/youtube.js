// YouTube helpers. No API key needed: thumbnails come from img.youtube.com
// and titles from YouTube's public oEmbed endpoint.

const ID = /^[A-Za-z0-9_-]{11}$/;

/** Pull the 11-character video id out of any common YouTube link. */
export function youtubeIdFrom(input = "") {
  const text = input.trim();
  if (ID.test(text)) return text;
  let url;
  try {
    url = new URL(text.startsWith("http") ? text : `https://${text}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, "");
  let id = null;
  if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = url.searchParams.get("v");
    if (!id) {
      const [, kind, value] = url.pathname.split("/");
      if (["embed", "live", "shorts", "v"].includes(kind)) id = value;
    }
  }
  return id && ID.test(id) ? id : null;
}

export const thumbnailOf = (id, size = "hqdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
export const watchUrlOf = (id) => `https://www.youtube.com/watch?v=${id}`;
// Privacy-enhanced embed: YouTube sets no cookies until the viewer presses play.
export const embedUrlOf = (id, { start = 0, autoplay = false } = {}) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1${autoplay ? "&autoplay=1" : ""}${
    start ? `&start=${start}` : ""
  }`;

/** Title and channel for a public or unlisted video. Returns null for private or deleted videos. */
export async function lookupVideo(id) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrlOf(id))}&format=json`,
    );
    if (!res.ok) return null;
    const data = await res.json();
    return { title: data.title, channel: data.author_name };
  } catch {
    return null;
  }
}

export const videoThumb = (v) => thumbnailOf(v.youtube_id, "mqdefault");
