import { thumbnailOf } from "../lib/youtube";
import { IconPlay } from "./icons";

function added(ts) {
  const d = Math.floor((Date.now() - new Date(ts)) / 86400000);
  if (d < 1) return "Added today";
  if (d === 1) return "Added yesterday";
  if (d < 30) return `Added ${d} days ago`;
  return `Added ${new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
}

/** A class: thumbnail with a play button, subject, title and when it was added. */
export function VideoCard({ video, onPlay, eager = false }) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="card card-link lift group w-full h-full text-left overflow-hidden flex flex-col"
      aria-label={`Play ${video.title}`}
    >
      <span className="relative block aspect-video overflow-hidden" style={{ backgroundColor: "var(--tint)" }}>
        <img
          src={thumbnailOf(video.youtube_id, "mqdefault")}
          srcSet={`${thumbnailOf(video.youtube_id, "mqdefault")} 320w, ${thumbnailOf(video.youtube_id)} 480w`}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          width="320"
          height="180"
          alt=""
          decoding="async"
          loading={eager ? "eager" : "lazy"}
          className="thumb-zoom absolute inset-0 w-full h-full object-cover"
        />
        <span
          className="play-pop absolute right-3 bottom-3 w-11 h-11 rounded-full flex items-center justify-center shadow-md"
          style={{ backgroundColor: "var(--accent)", color: "#fff" }}
        >
          <IconPlay size={18} />
        </span>
      </span>
      <span className="p-4 sm:p-5 flex-1 flex flex-col gap-2">
        {video.subject && <span className="badge self-start">{video.subject}</span>}
        <span className="font-display text-[17px] font-bold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
          {video.title}
        </span>
        <span className="mt-auto text-[13px]" style={{ color: "var(--muted)" }}>
          {added(video.created_at)}
        </span>
      </span>
    </button>
  );
}
