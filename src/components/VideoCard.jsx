import { thumbnailOf } from "../lib/youtube";
import { IconPlay } from "./icons";

function added(ts) {
  const d = Math.floor((Date.now() - new Date(ts)) / 86400000);
  if (d < 1) return "Added today";
  if (d === 1) return "Added yesterday";
  if (d < 30) return `Added ${d} days ago`;
  return `Added ${new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
}

/** A lesson video: thumbnail with a play button, title, subject and when it was added. */
export function VideoCard({ video, onPlay }) {
  return (
    <button
      onClick={() => onPlay(video)}
      className="group w-full h-full text-left rounded-xl overflow-hidden flex flex-col motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_rgba(42,18,20,0.35)]"
      style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
      aria-label={`Play ${video.title}`}
    >
      <div className="relative aspect-video overflow-hidden" style={{ backgroundColor: "var(--tint)" }}>
        <img
          src={thumbnailOf(video.youtube_id, "mqdefault")}
          srcSet={`${thumbnailOf(video.youtube_id, "mqdefault")} 320w, ${thumbnailOf(video.youtube_id)} 480w`}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          width="320"
          height="180"
          alt={`Thumbnail for ${video.title}`}
          decoding="async"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className="absolute left-3 bottom-3 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-transform group-hover:scale-110"
          style={{ backgroundColor: "var(--accent-2)", color: "#fff" }}
        >
          <IconPlay size={18} />
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="font-book text-[17px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
          {video.title}
        </p>
        <p className="mt-auto pt-2 text-[13px] flex flex-wrap gap-x-3" style={{ color: "var(--muted)" }}>
          {video.subject && <span style={{ color: "var(--accent-2)" }}>{video.subject}</span>}
          <span>{added(video.created_at)}</span>
        </p>
      </div>
    </button>
  );
}
