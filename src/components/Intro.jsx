import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { shelvesFrom } from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { thumbnailOf } from "../lib/youtube";
import { Mascot } from "./Mascot";
import { Footer } from "./Footer";
import { VideoCard } from "./VideoCard";
import { IconArrowRight, IconCard, IconPlay, IconShelf } from "./icons";
import { Brand, Logo } from "./Logo";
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

/** A class thumbnail shown at an angle beside the hero or the closing panel. Decorative. */
function FloatingThumb({ video, side, className = "" }) {
  if (!video) return null;
  return (
    <div aria-hidden="true" className={`absolute hidden xl:block w-[300px] pointer-events-none ${className}`} style={{ perspective: 900 }}>
      <div
        className="rounded-2xl overflow-hidden"
        style={{
          transform: side === "left" ? "rotateY(24deg) rotateZ(-4deg)" : "rotateY(-24deg) rotateZ(4deg)",
          border: "1px solid var(--line)",
          backgroundColor: "var(--surface)",
          boxShadow: "0 30px 50px -28px rgba(42,18,20,0.5)",
        }}
      >
        <img src={thumbnailOf(video.youtube_id, "mqdefault")} alt="" width="320" height="180" className="w-full aspect-video object-cover" />
        <p className="px-4 py-3 text-[14px] font-semibold line-clamp-1" style={{ color: "var(--ink)" }}>
          {video.title}
        </p>
      </div>
    </div>
  );
}

/** A large class card whose thumbnail fills the space it's given. */
function BigClass({ video, onPlay }) {
  return (
    <button
      onClick={() => onPlay(video)}
      className="group relative min-h-[280px] rounded-3xl overflow-hidden text-left flex flex-col justify-end"
      style={{ backgroundColor: "var(--ink)", border: "1px solid var(--line)" }}
      aria-label={`Play ${video.title}`}
    >
      <img
        src={thumbnailOf(video.youtube_id, "hqdefault")}
        alt={`Thumbnail for ${video.title}`}
        width="480"
        height="360"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <span className="relative m-4 sm:m-5 rounded-2xl p-4 sm:p-5 flex items-center gap-4" style={{ backgroundColor: "var(--surface)" }}>
        <span
          className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
          style={{ backgroundColor: "var(--accent)", color: "#fff" }}
        >
          <IconPlay size={18} />
        </span>
        <span className="font-book text-lg sm:text-xl font-bold leading-snug" style={{ color: "var(--ink)" }}>
          {video.title}
        </span>
      </span>
    </button>
  );
}

function Card({ children, className = "", tone = "surface" }) {
  return (
    <div
      className={`rounded-3xl p-6 sm:p-7 ${className}`}
      style={{
        backgroundColor: tone === "tint" ? "var(--tint)" : "var(--surface)",
        border: "1px solid var(--line)",
      }}
    >
      {children}
    </div>
  );
}

function CardLink({ onClick, children }) {
  return (
    <button onClick={onClick} className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold" style={{ color: "var(--accent)" }}>
      {children}
      <IconArrowRight size={16} />
    </button>
  );
}

const FEATURES = [
  [IconPlay, "Free to watch", "Every class plays right here, on any phone or computer. No YouTube login."],
  [IconShelf, "Sorted for you", "Classes are grouped by the exam they prepare for, and topics by subject."],
  [IconCard, "Nothing to sign up for", "No account, no cookies, no tracking. Open the site and start."],
];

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

  const navLink = "h-9 px-3.5 rounded-full text-[15px] font-medium flex items-center";
  const primary = "h-12 px-6 rounded-full text-base font-bold flex items-center gap-2";
  const secondary = "h-12 px-6 rounded-full text-base font-semibold flex items-center";

  return (
    <main className="min-h-screen flex flex-col overflow-x-clip">
      <BookOpening book={opening} onOpened={() => opening && onOpenShelf(opening.name)} />

      {/* Top bar: mark left, sections centered, action right */}
      <header className="sticky top-0 z-30 border-b" style={{ backgroundColor: "var(--bg)", borderColor: "var(--line)" }}>
        <div className="max-w-6xl mx-auto px-5 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-4">
          <a href="/#" aria-label="Boxset home">
            <Logo size={36} />
          </a>
          <nav className="flex justify-center items-center gap-0.5" aria-label="Sections">
            <button onClick={onSeeLessons} className={navLink} style={{ color: "var(--ink-soft)" }}>
              Classes
            </button>
            <button onClick={onStart} className={navLink} style={{ color: "var(--ink-soft)" }}>
              Topics
            </button>
            <a href="#about" className={`${navLink} hidden sm:flex`} style={{ color: "var(--ink-soft)" }}>
              About
            </a>
            <a href="#faq" className={`${navLink} hidden sm:flex`} style={{ color: "var(--ink-soft)" }}>
              FAQs
            </a>
          </nav>
          <button
            onClick={onSeeLessons}
            className="h-9 px-4 rounded-full text-[15px] font-bold hidden sm:flex items-center"
            style={{ backgroundColor: "var(--ink)", color: "#fff" }}
          >
            Start watching
          </button>
        </div>
      </header>

      {/* Hero: the full logo, large and centered */}
      <section className="relative">
        <FloatingThumb video={videos[1]} side="left" className="-left-24 top-[300px]" />
        <FloatingThumb video={videos[2]} side="right" className="-right-24 top-[340px]" />
        <div className="relative max-w-4xl mx-auto px-5 pt-16 sm:pt-24 pb-20 text-center flex flex-col items-center">
          <h1 className="sr-only">Boxset</h1>
          <span className="hidden sm:block">
            <Brand height={128} />
          </span>
          <span className="sm:hidden">
            <Brand height={76} />
          </span>
          <p
            className="mt-8 text-[1.6rem] sm:text-[2.4rem] leading-[1.15] max-w-[28ch] text-balance"
            style={{ fontFamily: "Manrope, sans-serif", fontWeight: 500, color: "var(--ink-soft)", letterSpacing: "-0.02em" }}
          >
            BrainBox's Civil Service Exam classes,{" "}
            <span style={{ fontWeight: 800, color: "var(--ink)" }}>all in one place and free to watch</span>
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <button onClick={onSeeLessons} className={primary} style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}>
              <IconPlay size={16} />
              Start watching
            </button>
            <button onClick={onStart} className={secondary} style={{ backgroundColor: "var(--tint)", color: "var(--ink)" }}>
              Browse topics
            </button>
          </div>
          <p className="mt-5 text-[15px]" style={{ color: "var(--muted)" }}>
            {upcoming
              ? `${upcoming.videos.length} ${upcoming.videos.length === 1 ? "class" : "classes"} so far for the ${upcoming.label}`
              : "Every class from the BrainBox YouTube channel"}
          </p>
        </div>
      </section>

      {/* Feature grid */}
      <section className="max-w-6xl w-full mx-auto px-5 pb-20">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="flex flex-col gap-5">
            <div className="pt-2 pb-4">
              <h2
                className="text-[2rem] sm:text-[2.4rem] leading-[1.1]"
                style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em" }}
              >
                Watch the class. Rewatch the hard parts. Pass.
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                New BrainBox streams show up here on their own, sorted by exam and subject, so you never dig through the
                channel again.
              </p>
            </div>
            <Card tone="tint" className="flex-1">
              <h3 className="font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
                Grouped by exam
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                The upcoming exam comes first, so you see the classes for the date you're taking.
              </p>
              {upcoming && (
                <p className="mt-4 inline-flex rounded-full px-3 py-1.5 text-[14px] font-semibold" style={{ backgroundColor: "var(--surface)", color: "var(--accent)" }}>
                  Next: {upcoming.label}
                </p>
              )}
              <div>
                <CardLink onClick={onSeeLessons}>See classes by exam</CardLink>
              </div>
            </Card>
          </div>

          <Card className="flex flex-col">
            <h3 className="font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
              Plays right here
            </h3>
            <p className="mt-2 mb-6 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Watch without leaving the page, then use Previous and Next to go through a whole set.
            </p>
            <div className="mt-auto">
              <FeaturedClass video={latest} onPlay={onPlay} season={upcoming?.label} />
            </div>
          </Card>

          <Card className="flex flex-col">
            <h3 className="font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
              Topics, shelved by subject
            </h3>
            <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              Every class has a topic card. Pull a book to open its subject.
            </p>
            <p className="mt-2 text-[14px]" style={{ color: "var(--muted)" }}>
              {loading ? "Opening the catalog…" : `${reviews.length} topics on ${shelves.length} shelves`}
            </p>
            <div className="mt-auto pt-8">
              <Shelf3D shelves={shelves} onPull={pull} />
            </div>
          </Card>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <h2
              className="text-[2rem] sm:text-[2.6rem] leading-[1.08]"
              style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em" }}
            >
              {videos.length ? `${videos.length} BrainBox classes, one shelf` : "BrainBox classes, one shelf"}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              BrainBox Tutorial and Review Center streams free classes for the Civil Service Exam, Professional and
              Sub-Professional, on its YouTube channel. Boxset collects every one of them so they're easy to find and
              rewatch.
            </p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3">
            {FEATURES.map(([Icon, t, d]) => (
              <li key={t}>
                <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "var(--tint)", color: "var(--accent)" }}>
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
                  {t}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {d}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Recent classes: one large, two beside it */}
      {videos.length > 3 && (
        <section className="max-w-6xl w-full mx-auto px-5 pb-20" aria-labelledby="recent-classes">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2
              id="recent-classes"
              className="text-[1.8rem] sm:text-[2.2rem]"
              style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em" }}
            >
              Recent classes
            </h2>
            <CardLink onClick={onSeeLessons}>See all {videos.length}</CardLink>
          </div>
          <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
            <BigClass video={videos[1]} onPlay={onPlay} />
            <div className="grid gap-5">
              {videos.slice(2, 4).map((v) => (
                <VideoCard key={v.id} video={v} onPlay={onPlay} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section id="faq" className="scroll-mt-20 border-t" style={{ borderColor: "var(--line)" }}>
        <div className="max-w-6xl mx-auto px-5 py-20 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2
              className="text-[2rem] sm:text-[2.4rem] leading-[1.1]"
              style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em" }}
            >
              Questions, answered
            </h2>
            <div className="mt-6 hidden lg:block">
              <Mascot
                compact
                tips={[
                  "Hoo! I'm Dewey, Boxset's librarian. Tap me for a study tip.",
                  "Watch one class a day, then explain it out loud. That's how it sticks.",
                  "Missed a live class? It's already here. Catch up before the next one.",
                ]}
              />
            </div>
          </div>
          <div className="divide-y rounded-3xl overflow-hidden" style={{ border: "1px solid var(--line)", backgroundColor: "var(--surface)" }}>
            {FAQS.map(([q, a]) => (
              <details key={q} className="group px-6 py-5" style={{ borderColor: "var(--line)" }}>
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

      {/* Closing panel */}
      <section className="max-w-6xl w-full mx-auto px-5 pb-16">
        <div className="relative overflow-hidden rounded-[2rem] px-6 py-20 sm:py-24 text-center" style={{ backgroundColor: "var(--accent)", color: "#fff" }}>
          <FloatingThumb video={videos[3]} side="left" className="-left-20 -top-10" />
          <FloatingThumb video={videos[4]} side="right" className="-right-20 -bottom-16" />
          <div className="relative">
            <h2
              className="text-[2rem] sm:text-[2.8rem] leading-[1.1] max-w-[20ch] mx-auto"
              style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}
            >
              The next exam is coming. Start with the latest class.
            </h2>
            <p className="mt-4 text-[17px] max-w-[46ch] mx-auto" style={{ color: "#f0dcdc" }}>
              Free, no account, and every class from the BrainBox YouTube channel in one place.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => latest && onPlay(latest)} className={primary} style={{ backgroundColor: "#fff", color: "var(--accent)" }}>
                <IconPlay size={16} />
                Play the latest class
              </button>
              <button onClick={onSeeLessons} className={secondary} style={{ backgroundColor: "rgba(255,255,255,0.14)", color: "#fff" }}>
                Browse all classes
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
