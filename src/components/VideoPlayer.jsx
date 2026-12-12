import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { embedUrlOf, watchUrlOf } from "../lib/youtube";
import { IconClose, IconExternal } from "./icons";

export function VideoPlayer({ video, onClose }) {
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
            <div className="aspect-video bg-black">
              <iframe
                src={embedUrlOf(video.youtube_id)}
                title={video.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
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
                  <p className="mt-3 text-[16px] leading-relaxed whitespace-pre-line" style={{ color: "var(--ink-soft)" }}>
                    {video.description}
                  </p>
                )}
                <a
                  href={watchUrlOf(video.youtube_id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium underline underline-offset-2"
                  style={{ color: "var(--accent)" }}
                >
                  Watch on YouTube <IconExternal size={15} />
                </a>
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
