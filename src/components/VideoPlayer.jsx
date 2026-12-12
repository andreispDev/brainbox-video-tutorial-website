import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { watchUrlOf } from "../lib/youtube";
import { IconClose } from "./icons";
import { StepNav, VideoFrame } from "./Watch";

/** Plays a lesson inside the app. `list` lets the viewer step to the previous or next lesson. */
export function VideoPlayer({ video, onClose, list = [], onChange }) {
  const index = video ? list.findIndex((v) => v.youtube_id === video.youtube_id) : -1;

  useEffect(() => {
    if (!video) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "var(--shade)" }} onClick={onClose} />
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-title"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 28, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl"
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
          >
            <VideoFrame id={video.youtube_id} title={video.title} />
            {index >= 0 && onChange && (
              <div className="px-6 pt-4">
                <StepNav
                  index={index}
                  total={list.length}
                  onPrev={() => onChange(list[index - 1])}
                  onNext={() => onChange(list[index + 1])}
                  noun="lesson"
                />
              </div>
            )}
            <div className="px-6 py-5 flex items-start gap-4">
              <div className="min-w-0 flex-1">
                {video.subject && (
                  <p className="text-[14px] font-medium" style={{ color: "var(--accent-2)" }}>
                    {video.subject}
                  </p>
                )}
                <h2 id="video-title" className="font-book text-2xl font-bold leading-tight" style={{ color: "var(--ink)" }}>
                  {video.title}
                </h2>
                {video.channel && (
                  <p className="mt-1 text-[14px]" style={{ color: "var(--muted)" }}>
                    {video.channel}
                  </p>
                )}
                {video.description && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[15px] font-bold" style={{ color: "var(--accent)" }}>
                      Description
                    </summary>
                    <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line" style={{ color: "var(--ink-soft)" }}>
                      {video.description}
                    </p>
                  </details>
                )}
                <p className="mt-4 text-[13px]" style={{ color: "var(--muted)" }}>
                  Video won't play?{" "}
                  <a href={watchUrlOf(video.youtube_id)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    Open it on YouTube
                  </a>
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close video"
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
              >
                <IconClose size={16} />
              </button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
