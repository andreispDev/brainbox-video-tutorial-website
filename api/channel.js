// Vercel serverless function: GET /api/channel
// Returns the BrainBox YouTube channel's newest public videos and finished live streams
// from YouTube's public RSS feed. No API key needed. Browsers can't read the feed
// directly (no CORS), so the app asks this function instead.

const CHANNEL_ID = "UCOo3jzU--Jjt9bg3dFvsFSQ"; // youtube.com/@BrainboxYoutubeChannel
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const decode = (s = "") =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1].trim()) : "";
};

export function parseFeed(xml) {
  const channel = pick(xml.split("<entry>")[0], "name") || "Brainbox YouTube Channel";
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, entry]) => {
      const id = pick(entry, "yt:videoId");
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
      const description = pick(entry, "media:description");
      return {
        id: `yt-${id}`,
        youtube_id: id,
        title: pick(entry, "title").slice(0, 200),
        description: description.length > 600 ? `${description.slice(0, 600).trimEnd()}…` : description,
        channel,
        created_at: pick(entry, "published"),
        source: "channel",
      };
    })
    .filter(Boolean);
}

export default async function handler(req, res) {
  try {
    const feed = await fetch(FEED, { headers: { "user-agent": "BrainBoxReviewer/1.0" } });
    if (!feed.ok) throw new Error(`YouTube feed returned ${feed.status}`);
    const videos = parseFeed(await feed.text());
    res.statusCode = 200;
    res.setHeader("content-type", "application/json; charset=utf-8");
    // Vercel's CDN keeps the answer for 15 minutes, then refreshes in the background.
    res.setHeader("cache-control", "public, s-maxage=900, stale-while-revalidate=3600");
    res.end(JSON.stringify({ videos }));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader("content-type", "application/json; charset=utf-8");
    res.setHeader("cache-control", "no-store");
    res.end(JSON.stringify({ videos: [], error: String(err.message || err) }));
  }
}
