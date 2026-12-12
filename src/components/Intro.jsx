import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, listStagger } from "../lib/motion";
import { shelvesFrom } from "../lib/topics";
import { Mascot } from "./Mascot";
import { Footer } from "./Footer";
import { VideoCard } from "./VideoCard";
import { IconArrowRight, IconBookOpen, IconCard, IconClock, IconShelf, IconVideo } from "./icons";
import { Brand } from "./Logo";
import { Highlight } from "./Highlight";
import { BookOpening } from "./BookOpening";

// Small looping motions for the "how it works" icons, so each one acts out its step.
const STEP_ICONS = [
  { Icon: IconShelf, move: { y: [0, -3, 0] } },
  { Icon: IconCard, move: { rotate: [0, -8, 8, 0] } },
  { Icon: IconClock, move: { rotate: [0, 360] } },
];

// Spine heights and tones vary so the shelf reads as real books.
const HEIGHTS = [92, 80, 100, 86, 96, 78, 90];
const TONES = [1, 0.82, 0.92, 0.7, 0.86, 0.76, 0.95];

export function Intro({ reviews, loading, onStart, onOpenShelf, videos = [], onPlay, onSeeLessons }) {
  const shelves = shelvesFrom(reviews);
  const weeks = new Set(reviews.map((r) => r.week).filter(Boolean)).size;
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(null);

  // Pull a book: it swings open, then its shelf opens. Skipped for reduced motion.
  function pull(name, color) {
    if (reduce) return onOpenShelf(name);
    setOpening({ name, color });
  }

  return (
    <main className="min-h-screen flex flex-col">
      <BookOpening book={opening} onOpened={() => opening && onOpenShelf(opening.name)} />

      <div className="relative overflow-hidden">
      {/* Background blobs */}
      <div aria-hidden="true">
        <span className="blob" style={{ width: 380, height: 380, top: -120, left: -140, backgroundColor: "#e8b4b5" }} />
        <span className="blob" style={{ width: 320, height: 320, top: 140, right: -110, backgroundColor: "#b9c6ee", animationDelay: "-6s" }} />
        <span className="blob" style={{ width: 220, height: 220, bottom: -60, left: "38%", backgroundColor: "#f6d58f", opacity: 0.4, animationDelay: "-12s" }} />
      </div>

      <header className="relative max-w-5xl w-full mx-auto px-5 pt-6">
        <Brand size={34} />
      </header>

      <section className="relative max-w-5xl w-full mx-auto px-5 pt-14 sm:pt-20 pb-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] items-end">
        <div>
          <h1
            className="font-book text-[2.6rem] sm:text-[3.4rem] leading-[1.05] font-bold"
            style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}
          >
            Every review topic, <Highlight>shelved by subject</Highlight>.
          </h1>
          <p
            className="font-book mt-5 text-lg sm:text-xl leading-relaxed max-w-[34ch]"
            style={{ color: "var(--ink-soft)" }}
          >
            Eligibook is a small reading room for your Civil Service Exam review. Each week's topics are filed like a
            library catalog, so you always know <Highlight delay={0.9} color="#b9c6ee">what to study</Highlight>, when,
            and where to find the material.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              onClick={onStart}
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
              className="h-12 pl-4 pr-5 rounded-full text-base font-bold flex items-center gap-2.5 shadow-[0_10px_24px_-12px_rgba(123,17,19,0.7)]"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
            >
              <motion.span
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.16)" }}
                animate={reduce ? undefined : { rotate: [0, -6, 6, 0], y: [0, -2, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
              >
                <IconBookOpen size={18} />
              </motion.span>
              Browse the shelves
              <motion.span variants={{ hover: { x: 4 } }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
                <IconArrowRight size={18} />
              </motion.span>
            </motion.button>
            <p className="text-[15px]" style={{ color: "var(--muted)" }}>
              {loading
                ? "Opening the catalog…"
                : reviews.length
                  ? `${reviews.length} topics on ${shelves.length} shelves${weeks ? ` across ${weeks} weeks` : ""}`
                  : "The catalog is empty. Add your first topic inside."}
            </p>
          </div>
        </div>

        {/* The bookshelf: one spine per subject */}
        <div>
          <div className="flex items-end gap-1.5 sm:gap-2 px-2" role="list" aria-label="Subjects">
            {shelves.slice(0, 8).map((s, i) => (
              <motion.button
                role="listitem"
                key={s.name}
                onClick={(e) => pull(s.name, getComputedStyle(e.currentTarget).backgroundColor)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 * i, type: "spring", stiffness: 260, damping: 22 }}
                whileHover={{ y: -10 }}
                className="group relative flex-1 min-w-0 rounded-t-[6px] rounded-b-[2px] flex flex-col items-center justify-between py-3"
                style={{
                  height: `${HEIGHTS[i % HEIGHTS.length] * 2.4}px`,
                  // every third book is maroon, the rest are navy in slightly different tones
                  backgroundColor:
                    i % 3 === 1
                      ? "var(--accent-2)"
                      : `color-mix(in srgb, var(--accent) ${TONES[i % TONES.length] * 100}%, var(--ink))`,
                  color: "var(--accent-ink)",
                  maxWidth: 84,
                }}
                aria-label={`Open the ${s.name} shelf`}
              >
                <span className="w-[70%] h-px opacity-50" style={{ backgroundColor: "var(--sky)" }} />
                <span
                  className="font-book text-[15px] sm:text-base font-semibold whitespace-nowrap"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {s.name}
                </span>
                <span className="flex flex-col items-center gap-1">
                  <span className="w-[70%] min-w-6 h-px opacity-50" style={{ backgroundColor: "var(--sky)" }} />
                  <span className="text-xs font-bold tabular-nums" style={{ color: "var(--accent-ink)", opacity: 0.75 }}>
                    {s.items.length || "–"}
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
          <div className="h-3 rounded-sm" style={{ backgroundColor: "var(--ink-soft)" }} />
          <p className="mt-3 text-[15px]" style={{ color: "var(--muted)" }}>
            Pull a book to open that subject.
          </p>
        </div>
      </section>
      </div>

      {videos.length > 0 && (
        <section className="max-w-5xl w-full mx-auto px-5 pb-12" aria-labelledby="recent-videos">
          <div className="flex items-end justify-between gap-4 mb-4">
            <h2
              id="recent-videos"
              className="flex items-center gap-2 font-book text-2xl font-bold"
              style={{ color: "var(--ink)" }}
            >
              <span className="relative flex" style={{ color: "var(--accent-2)" }}>
                <IconVideo size={22} />
                <motion.span
                  className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                  animate={reduce ? undefined : { scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
              </span>
              Recently added lessons
            </h2>
            <button
              onClick={onSeeLessons}
              className="shrink-0 text-[15px] font-medium underline underline-offset-2"
              style={{ color: "var(--accent)" }}
            >
              See all {videos.length} {videos.length === 1 ? "lesson" : "lessons"}
            </button>
          </div>
          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={listStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {videos.slice(0, 3).map((v) => (
              <motion.div key={v.id} variants={fadeUp}>
                <VideoCard video={v} onPlay={onPlay} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      <section
        className="mt-auto border-t"
        style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}
      >
        <div className="max-w-5xl mx-auto px-5 py-10 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-book text-2xl font-bold" style={{ color: "var(--ink)" }}>
              How studying here works
            </h2>
            <ol className="mt-5 space-y-4">
              {[
                ["Pick a shelf.", "Subjects like Analytical or Numerical each have their own shelf."],
                ["Open a topic card.", "It tells you what to review, the week and day it's scheduled, and links to the material."],
                ["Come back anytime.", "Cards you've opened wait for you under Recently opened."],
              ].map(([t, d], i) => {
                const { Icon, move } = STEP_ICONS[i];
                return (
                <li key={t} className="flex gap-4">
                  <span
                    className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "var(--tint)", color: "var(--accent)" }}
                  >
                    <motion.span
                      className="flex"
                      animate={reduce ? undefined : move}
                      transition={{ duration: i === 2 ? 6 : 2.2, repeat: Infinity, ease: i === 2 ? "linear" : "easeInOut", repeatDelay: i === 2 ? 0 : 1 + i * 0.4 }}
                    >
                      <Icon size={20} />
                    </motion.span>
                  </span>
                  <p className="text-[17px] leading-snug pt-1" style={{ color: "var(--ink-soft)" }}>
                    <strong style={{ color: "var(--ink)" }}>{t}</strong> {d}
                  </p>
                </li>
                );
              })}
            </ol>
          </div>
          <div className="md:pt-2">
            <Mascot
              tips={[
                "Hoo! I'm Dewey, Eligibook's librarian. Tap me any time for a study tip.",
                "Not sure where to begin? Start with this week's shelf and one card.",
                "Read a card, close it, then explain it out loud. That's how it sticks.",
              ]}
            />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
