import { useEffect } from "react";
import { embedUrlOf } from "../lib/youtube";
import { IconChevronLeft, IconChevronRight } from "./icons";

/** The YouTube player, shown inside the app. Plays as soon as it opens. */
export function VideoFrame({ id, title }) {
  return (
    <div className="aspect-video bg-black">
      <iframe
        key={id}
        src={embedUrlOf(id, { autoplay: true })}
        title={title}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

/** Previous / next buttons (and ← → keys) for moving through a list without closing. */
export function StepNav({ index, total, onPrev, onNext, noun = "video" }) {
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
  const btn = "h-10 px-4 rounded-full flex items-center gap-1.5 text-[15px] font-bold disabled:opacity-35";
  const style = { border: "1px solid var(--line-strong)", color: "var(--ink)" };
  return (
    <nav className="flex items-center justify-between gap-3" aria-label={`Other ${noun === "class" ? "classes" : `${noun}s`}`}>
      <button onClick={onPrev} disabled={index <= 0} className={btn} style={style}>
        <IconChevronLeft size={16} /> Previous
      </button>
      <span className="text-[14px] tabular-nums" style={{ color: "var(--muted)" }}>
        {index + 1} of {total}
      </span>
      <button onClick={onNext} disabled={index >= total - 1} className={btn} style={style}>
        Next <IconChevronRight size={16} />
      </button>
    </nav>
  );
}
