import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { hostOf, scheduleOf, subjectOf, topicLines } from "../lib/topics";
import { safeUrl } from "../lib/guard";
import { watchUrlOf, youtubeIdFrom } from "../lib/youtube";
import { StepNav, VideoFrame } from "./Watch";
import { IconCalendar, IconClose, IconExternal, IconShelf } from "./icons";

function Row({ icon, label, children }) {
  return (
    <div className="grid grid-cols-[22px_1fr] gap-x-3 gap-y-1">
      <span className="pt-0.5" style={{ color: "var(--muted)" }}>
        {icon}
      </span>
      <div>
        <p className="text-[13px] font-medium" style={{ color: "var(--muted)" }}>
          {label}
        </p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  );
}

/** A topic with its class video playing inside the app. `list` lets the viewer step through topics. */
export function TopicDetail({ item, onClose, onOpenShelf, list = [], onChange }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  const lines = item ? topicLines(item.topic) : [];
  const schedule = item ? scheduleOf(item) : "";
  const link = item ? safeUrl(item.link) : null;
  const videoId = link ? youtubeIdFrom(link) : null;
  const index = item ? list.findIndex((r) => r.id === item.id) : -1;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "var(--shade)" }}
            onClick={onClose}
          />
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="topic-title"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 28, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`relative z-10 w-full ${videoId ? "sm:max-w-3xl" : "sm:max-w-lg"} max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl`}
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
          >
            {videoId && <VideoFrame id={videoId} title={lines[0] || "Class video"} />}
            {index >= 0 && onChange && (
              <div className="px-6 pt-4">
                <StepNav
                  index={index}
                  total={list.length}
                  onPrev={() => onChange(list[index - 1])}
                  onNext={() => onChange(list[index + 1])}
                  noun="topic"
                />
              </div>
            )}

            {/* Catalog-card header strip */}
            <div
              className="px-6 pt-5 pb-4 flex items-start justify-between gap-4 border-b"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="min-w-0">
                <button
                  onClick={() => {
                    onOpenShelf(subjectOf(item));
                    onClose();
                  }}
                  className="text-[14px] font-medium underline-offset-2 hover:underline"
                  style={{ color: "var(--accent-2)" }}
                >
                  {subjectOf(item)} shelf
                </button>
                <h2
                  id="topic-title"
                  className="font-book text-2xl font-bold leading-tight mt-1"
                  style={{ color: "var(--ink)" }}
                >
                  {lines[0] || "Untitled topic"}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
              >
                <IconClose size={16} />
              </button>
            </div>

            <div className="px-6 py-5 space-y-5">
              <section>
                <h3 className="font-book text-lg font-semibold" style={{ color: "var(--ink)" }}>
                  What to review
                </h3>
                {lines.length ? (
                  <ul className="mt-2 space-y-2">
                    {lines.map((l, i) => (
                      <li
                        key={i}
                        className="font-book text-[17px] leading-relaxed flex gap-3"
                        style={{ color: "var(--ink-soft)" }}
                      >
                        <span
                          className="mt-[0.7em] w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: "var(--accent-2)" }}
                        />
                        {l}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[15px]" style={{ color: "var(--muted)" }}>
                    No details were written for this topic yet.
                  </p>
                )}
              </section>

              <div className="space-y-4 pt-1">
                <Row icon={<IconShelf size={18} />} label="Subject">
                  <p style={{ color: "var(--ink)" }}>{subjectOf(item)}</p>
                </Row>
                <Row icon={<IconCalendar size={18} />} label="Scheduled for">
                  <p style={{ color: "var(--ink)" }}>{schedule || "No date set"}</p>
                </Row>
              </div>
            </div>

            <div className="px-6 pb-6">
              {videoId ? (
                <p className="text-[13px]" style={{ color: "var(--muted)" }}>
                  Video won't play?{" "}
                  <a href={watchUrlOf(videoId)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    Open it on YouTube
                  </a>
                </p>
              ) : link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 h-12 px-5 rounded-full font-bold"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
                >
                  <span className="truncate">Open study material on {hostOf(link)}</span>
                  <IconExternal size={17} />
                </a>
              ) : (
                <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                  This topic has no study link.
                </p>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
