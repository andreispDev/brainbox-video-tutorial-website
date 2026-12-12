import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { fadeUp, listStagger } from "../lib/motion";
import { shelvesFrom } from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { thumbnailOf } from "../lib/youtube";
import { Mascot } from "./Mascot";
import { Footer } from "./Footer";
import { VideoCard } from "./VideoCard";
import { IconArrowRight, IconCard, IconPlay, IconShelf, IconVideo } from "./icons";
import { Brand } from "./Logo";
import { Highlight } from "./Highlight";
import { BookOpening } from "./BookOpening";

const HEIGHTS = [92, 80, 100, 86, 96, 78, 90];
const SPINES = ["#7b1113", "#1f3a8a", "#6a0f11", "#8a1c1f", "#1b3279", "#731315"];

const FAQS = [
  ["Is Boxset free?", "Yes. Every class is free to watch, and you don't need an account or a YouTube login."],
  [
    "Who teaches the classes?",
    "All classes are by BrainBox Tutorial and Review Center and are streamed on the BrainBox YouTube channel. Boxset only collects them in one place so they're easy to find and rewatch.",
  ],
  [
    "How soon do new classes show up?",
    "Classes from the BrainBox channel appear here on their own, usually within 30 minutes after a stream ends. Older classes and review topics are added by the site admin.",
  ],
  [
    "Why are classes grouped by exam?",
    "Each class belongs to the Civil Service Exam it prepares for. The upcoming exam comes first, so you always see the classes for the date you're taking.",
  ],
  [
    "Can I watch on my phone?",
    "Yes. Classes play right inside Boxset on any phone or computer. Use Previous and Next to go through a whole set without leaving the page.",
  ],
  ["Can I download the classes?", "No. Classes stream from YouTube, so you need an internet connection to watch."],
  [
    "Is Boxset connected to the Civil Service Commission?",
    "No. Boxset is a study aid and isn't affiliated with the Civil Service Commission. Always check csc.gov.ph for official exam announcements.",
  ],
  [
    "A class won't play. What do I do?",
    'Under the player there\'s an "Open it on YouTube" link as a backup. Some networks block embedded videos.',
  ],
];

/** A card that tilts in 3D toward the pointer. Still for people who prefer reduced motion. */
function Tilt({ children }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 18 });

  function move(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        onPointerMove={move}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** The newest class, large, with a 3D tilt. */
function FeaturedClass({ video, onPlay, season }) {
  if (!video) return null;
  return (
    <Tilt>
      <button
        onClick={() => onPlay(video)}
        className="group block w-full text-left rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--line)",
          boxShadow: "0 30px 60px -30px rgba(42,18,20,0.45)",
        }}
        aria-label={`Play the latest class: ${video.title}`}
      >
        <div className="relative aspect-video" style={{ backgroundColor: "var(--tint)" }}>
          <img
            src={thumbnailOf(video.youtube_id, "hqdefault")}
            alt={`Thumbnail for ${video.title}`}
            width="480"
            height="270"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span
            className="absolute inset-0 m-auto w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
            style={{ backgroundColor: "var(--accent)", color: "#fff" }}
          >
            <IconPlay size={26} />
          </span>
        </div>
        <div className="p-5">
          <p className="text-[14px] font-bold" style={{ color: "var(--accent)" }}>
            Latest class{season ? `, for the ${season}` : ""}
          </p>
          <p className="mt-1 font-book text-xl font-bold leading-snug" style={{ color: "var(--ink)" }}>
            {video.title}
          </p>
        </div>
      </button>
    </Tilt>
  );
}

/** A bookshelf drawn in 3D: each subject is a book with a spine, a page edge and a top. */
function Shelf3D({ shelves, onPull }) {
  return (
    <div style={{ perspective: 1100 }}>
      <div className="relative px-2" style={{ transform: "rotateX(6deg) rotateY(-18deg)", transformStyle: "preserve-3d" }}>
        <div className="flex items-end gap-3 sm:gap-4" role="list" aria-label="Subjects" style={{ transformStyle: "preserve-3d" }}>
          {shelves.slice(0, 8).map((s, i) => {
            const color = SPINES[i % SPINES.length];
            return (
              <motion.button
                role="listitem"
                key={s.name}
                onClick={() => onPull(s.name, color)}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.06 * i, type: "spring", stiffness: 260, damping: 22 }}
                whileHover={{ y: -14 }}
                className="relative flex-1 min-w-0"
                style={{ height: HEIGHTS[i % HEIGHTS.length] * 2.3, maxWidth: 78, transformStyle: "preserve-3d" }}
                aria-label={`Open the ${s.name} shelf`}
              >
                {/* Spine (front) */}
                <span
                  className="absolute inset-0 rounded-t-[5px] rounded-b-[2px] flex flex-col items-center justify-between py-3"
                  style={{ backgroundColor: color, color: "#fff" }}
                >
                  <span className="w-[70%] h-px opacity-50" style={{ backgroundColor: "#f0dcdc" }} />
                  <span
                    className="font-book text-[15px] sm:text-base font-semibold whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {s.name}
                  </span>
                  <span className="text-xs font-bold tabular-nums opacity-80">{s.items.length || "–"}</span>
                </span>
                {/* Page edge (right side) */}
                <span
                  aria-hidden="true"
                  className="absolute top-[3px] right-0 bottom-0"
                  style={{
                    width: 30,
                    backgroundColor: "#efe4d6",
                    borderTop: `3px solid ${color}`,
                    transformOrigin: "right center",
                    transform: "rotateY(90deg)",
                  }}
                />
                {/* Top */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-full"
                  style={{
                    height: 30,
                    backgroundColor: color,
                    filter: "brightness(0.78)",
                    transformOrigin: "top center",
                    transform: "rotateX(90deg)",
                  }}
                />
              </motion.button>
            );
          })}
        </div>
        <div className="h-3 rounded-sm" style={{ backgroundColor: "var(--ink-soft)" }} />
      </div>
    </div>
  );
}

export function Intro({ reviews, loading, onStart, onOpenShelf, videos = [], onPlay, onSeeLessons, focus }) {
  const shelves = shelvesFrom(reviews);
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(null);
  const upcoming = seasonsFrom(videos).find((s) => s.status === "Upcoming");
  const latest = videos[0];

  // "#about" and "#faq" land on their section of this page. Runs again once classes
  // and topics load, because they push the sections further down.
  const ready = !loading && videos.length > 0;
  useEffect(() => {
    if (focus) document.getElementById(focus)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [focus, reduce, ready]);

  function pull(name, color) {
    if (reduce) return onOpenShelf(name);
    setOpening({ name, color });
  }

  const navLink = "h-9 px-3.5 rounded-full text-[15px] flex items-center";

  return (
    <main className="min-h-screen flex flex-col">
      <BookOpening book={opening} onOpened={() => opening && onOpenShelf(opening.name)} />

      <header className="max-w-6xl w-full mx-auto px-5 pt-6 flex items-center gap-4">
        <Brand size={34} />
        <nav className="ml-auto flex items-center gap-1" aria-label="Sections">
          <button onClick={onSeeLessons} className={navLink} style={{ color: "var(--ink-soft)" }}>
            Classes
          </button>
          <button onClick={onStart} className={navLink} style={{ color: "var(--ink-soft)" }}>
            Topics
          </button>
          <a href="#about" className={`${navLink} hidden sm:flex`} style={{ color: "var(--ink-soft)" }}>
            About
          </a>
        </nav>
      </header>

      {/* Hero: what Boxset is, and the newest class */}
      <section className="max-w-6xl w-full mx-auto px-5 pt-12 sm:pt-16 pb-14 grid gap-12 lg:grid-cols-[1fr_1.05fr] items-center">
        <div>
          <h1
            className="font-book text-[2.5rem] sm:text-[3.3rem] leading-[1.05] font-bold"
            style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}
          >
            Every BrainBox class, <Highlight>in one box set</Highlight>.
          </h1>
          <p className="font-book mt-5 text-lg sm:text-xl leading-relaxed max-w-[38ch]" style={{ color: "var(--ink-soft)" }}>
            Boxset gathers the free Civil Service Exam classes BrainBox streams on YouTube and sorts them by exam and
            subject, so you can watch, rewatch and catch up without digging through the channel.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.button
              onClick={onSeeLessons}
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
              className="h-12 pl-4 pr-5 rounded-full text-base font-bold flex items-center gap-2.5 shadow-[0_10px_24px_-12px_rgba(123,17,19,0.7)]"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
            >
              <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.16)" }}>
                <IconPlay size={16} />
              </span>
              Start watching
              <motion.span variants={{ hover: { x: 4 } }} transition={{ type: "spring", stiffness: 400, damping: 18 }}>
                <IconArrowRight size={18} />
              </motion.span>
            </motion.button>
            <p className="text-[15px]" style={{ color: "var(--muted)" }}>
              {upcoming
                ? `${upcoming.videos.length} ${upcoming.videos.length === 1 ? "class" : "classes"} so far for the ${upcoming.label}`
                : videos.length
                  ? `${videos.length} classes and counting`
                  : "Loading classes…"}
            </p>
          </div>
        </div>
        <FeaturedClass video={latest} onPlay={onPlay} season={upcoming?.label} />
      </section>

      {/* More recent classes */}
      {videos.length > 1 && (
        <section className="max-w-6xl w-full mx-auto px-5 pb-14" aria-labelledby="latest-classes">
          <div className="flex items-end justify-between gap-4 mb-4">
            <h2 id="latest-classes" className="flex items-center gap-2 font-book text-2xl font-bold" style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--accent-2)" }}>
                <IconVideo size={22} />
              </span>
              More recent classes
            </h2>
            <button onClick={onSeeLessons} className="shrink-0 text-[15px] font-medium underline underline-offset-2" style={{ color: "var(--accent)" }}>
              See all {videos.length} classes
            </button>
          </div>
          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={listStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {videos.slice(1, 4).map((v) => (
              <motion.div key={v.id} variants={fadeUp}>
                <VideoCard video={v} onPlay={onPlay} />
              </motion.div>
            ))}
          </motion.div>
        </section>
      )}

      {/* Topics by subject */}
      <section className="border-y" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto px-5 py-14 grid gap-12 lg:grid-cols-[1fr_1.2fr] items-center">
          <div>
            <h2 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
              Review topics, shelved by subject
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed max-w-[42ch]" style={{ color: "var(--ink-soft)" }}>
              Each class has a topic card: what was covered, the week and day, and the video. Pull a book to open that
              subject.
            </p>
            <p className="mt-4 text-[15px]" style={{ color: "var(--muted)" }}>
              {loading ? "Opening the catalog…" : `${reviews.length} topics on ${shelves.length} shelves`}
            </p>
          </div>
          <Shelf3D shelves={shelves} onPull={pull} />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-6 max-w-6xl w-full mx-auto px-5 py-16 grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
            About Boxset
          </h2>
          <div className="mt-4 space-y-4 text-[17px] leading-relaxed max-w-[60ch]" style={{ color: "var(--ink-soft)" }}>
            <p>
              BrainBox Tutorial and Review Center runs free live classes for the Civil Service Exam, Professional and
              Sub-Professional, on its YouTube channel. Boxset puts every one of those classes on one shelf.
            </p>
            <p>
              Classes are grouped by the exam they prepare for and by subject: Verbal, Analytical, Clerical and
              Numerical Ability, and General Information. Every video plays right here, and nothing needs an account.
            </p>
          </div>
          <h3 className="mt-8 font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
            How to use it
          </h3>
          <ol className="mt-4 space-y-4">
            {[
              [IconVideo, "Watch the latest class.", "New BrainBox streams land on the Classes page on their own."],
              [IconShelf, "Catch up by subject.", "Open Topics and pick a shelf to see what each class covered."],
              [IconCard, "Rewatch before the exam.", "Use Previous and Next to go through a whole set in order."],
            ].map(([Icon, t, d]) => (
              <li key={t} className="flex gap-4">
                <span
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--tint)", color: "var(--accent)" }}
                >
                  <Icon size={20} />
                </span>
                <p className="text-[17px] leading-snug pt-1.5" style={{ color: "var(--ink-soft)" }}>
                  <strong style={{ color: "var(--ink)" }}>{t}</strong> {d}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div className="md:pt-2">
          <Mascot
            tips={[
              "Hoo! I'm Dewey, Boxset's librarian. Tap me for a study tip.",
              "Watch one class a day, then explain it out loud. That's how it sticks.",
              "Missed a live class? It's already here. Catch up before the next one.",
            ]}
          />
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="scroll-mt-6 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="max-w-3xl mx-auto px-5 py-16">
          <h2 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y rounded-2xl overflow-hidden" style={{ border: "1px solid var(--line)", backgroundColor: "var(--surface)" }}>
            {FAQS.map(([q, a]) => (
              <details key={q} className="group px-5 py-4" style={{ borderColor: "var(--line)" }}>
                <summary
                  className="cursor-pointer list-none flex items-center justify-between gap-4 font-book text-[18px] font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  {q}
                  <span className="shrink-0 transition-transform group-open:rotate-90" style={{ color: "var(--accent)" }}>
                    <IconArrowRight size={18} />
                  </span>
                </summary>
                <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
