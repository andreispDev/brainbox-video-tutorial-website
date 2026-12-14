import { useEffect } from "react";
import { embedUrlOf } from "../lib/youtube";
import { IconChevronLeft, IconChevronRight, IconPlay } from "./icons";

/** The YouTube player, shown inside the app. Plays as soon as it opens. */
export function VideoFrame({ id, title }) {
  return (
    <div className="aspect-video bg-black">
      <iframe
        key={id}
        src={embedUrlOf(id, { autoplay: true })}
        title={title}
        width="1280"
        height="720"
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

/** Previous / next buttons (and ← → keys) for moving through a list without closing. */
export function StepNav({ index, total, onPrev, onNext, noun = "class" }) {
  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(document.activeElement?.tagName)) return;
      if (e.key === "ArrowLeft" && index > 0) onPrev();
      if (e.key === "ArrowRight" && index < total - 1) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onPrev, onNext]);

  if (total < 2) return null;
  return (
    <nav className="flex items-center justify-between gap-3" aria-label={`Other ${noun === "class" ? "classes" : `${noun}s`}`}>
      <button type="button" onClick={onPrev} disabled={index <= 0} className="btn btn-secondary btn-sm">
        <IconChevronLeft size={16} /> Previous
      </button>
      <span className="text-[14px] tabular-nums" style={{ color: "var(--muted)" }}>
        {index + 1} of {total}
      </span>
      <button type="button" onClick={onNext} disabled={index >= total - 1} className="btn btn-secondary btn-sm">
        Next <IconChevronRight size={16} />
      </button>
    </nav>
  );
}

/**
 * "Up next": the items around the current one, like a course outline. `thumbOf`
 * gives each item's thumbnail; `titleOf` its title.
 */
export function UpNext({ list, index, onPick, titleOf, thumbOf, metaOf }) {
  if (list.length < 2) return null;
  const start = Math.max(0, Math.min(index - 1, list.length - 6));
  const items = list.slice(start, start + 6);
  return (
    <section aria-labelledby="up-next">
      <h3 id="up-next" className="font-display text-[17px] font-bold" style={{ color: "var(--ink)" }}>
        In this list
      </h3>
      <ol className="mt-3 grid gap-1">
        {items.map((item, i) => {
          const at = start + i;
          const current = at === index;
          const thumb = thumbOf(item);
          return (
            <li key={at}>
              <button
                type="button"
                onClick={() => onPick(item)}
                aria-current={current ? "true" : undefined}
                className="w-full text-left rounded-xl p-2 grid grid-cols-[88px_1fr] gap-3 items-center"
                style={current ? { backgroundColor: "var(--tint)" } : undefined}
              >
                <span className="relative block aspect-video rounded-lg overflow-hidden" style={{ backgroundColor: "var(--tint)" }}>
                  {thumb && <img src={thumb} alt="" width="88" height="50" loading="lazy" className="w-full h-full object-cover" />}
                  {current && (
                    <span className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgb(28 19 20 / 0.5)", color: "#fff" }}>
                      <IconPlay size={16} />
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold leading-snug line-clamp-2" style={{ color: "var(--ink)" }}>
                    {titleOf(item)}
                  </span>
                  {metaOf && (
                    <span className="block mt-0.5 text-[12px]" style={{ color: "var(--muted)" }}>
                      {metaOf(item)}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
