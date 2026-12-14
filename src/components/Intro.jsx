import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { shelvesFrom } from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { thumbnailOf } from "../lib/youtube";
import { VideoCard } from "./VideoCard";
import { Container, SectionHeading } from "./ui";
import { IconArrowRight, IconPlay, IconSearch } from "./icons";

// What each part of the exam covers, for the subject cards.
const ABOUT_SUBJECT = {
  "Verbal Ability": "Vocabulary, grammar, analogies and reading comprehension.",
  "Analytical Ability": "Word and number patterns, logic and data interpretation.",
  "Clerical Ability": "Filing, alphabetizing, spelling and clerical operations.",
  "Numerical Ability": "Arithmetic, fractions, percentages and word problems.",
  "General Information": "The Constitution, RA 6713, peace and human rights, environment.",
};

const FAQS = [
  ["Is reView free?", "Yes. Every class is free to watch, and you don't need an account or a YouTube login."],
  [
    "Are these courses?",
    "No. There's nothing to enroll in or pay for. reView is a library of BrainBox's free review classes, sorted so you can find the one you need and watch it again.",
  ],
  [
    "Who teaches the classes?",
    "BrainBox Tutorial and Review Center. The classes are streamed on the BrainBox YouTube channel; reView only collects them in one place.",
  ],
  [
    "How soon do new classes show up?",
    "Usually within 30 minutes after a stream ends. Older classes and topic notes are added by the site admin.",
  ],
  ["Can I watch on my phone?", "Yes. Classes play right inside reView on any phone or computer."],
  ["Can I download the classes?", "No. Classes stream from YouTube, so you need an internet connection to watch."],
  [
    "Is reView connected to the Civil Service Commission?",
    "No. reView is a study aid. Check csc.gov.ph for official exam dates and announcements.",
  ],
];

const STEPS = [
  ["Pick a subject", "Start from the part of the exam you find hardest, or from the newest class."],
  ["Watch the class", "Every class plays here, with the rest of its list beside it."],
  ["Rewatch before the exam", "Come back to the hard parts as often as you need. Nothing to sign up for."],
];

/** Tilts its child toward the pointer in 3D. Still for people who prefer reduced motion. */
function Tilt({ children }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 20 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 180, damping: 20 });
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => (x.set(0), y.set(0))}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** The hero's right side: the newest class as a player, with what comes next under it. */
function NowPlaying({ videos, onPlay, season }) {
  const [first, ...rest] = videos;
  if (!first) return <div className="card aspect-[4/3]" aria-hidden="true" />;
  return (
    <Tilt>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[28px] translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6"
          style={{ backgroundColor: "var(--accent)" }}
        />
        <div className="relative card overflow-hidden" style={{ borderRadius: "var(--radius-panel)", boxShadow: "0 40px 70px -40px rgb(28 19 20 / 0.55)" }}>
          <button type="button" onClick={() => onPlay(first)} className="group relative block w-full aspect-video" aria-label={`Play ${first.title}`}>
            <img
              src={thumbnailOf(first.youtube_id, "hqdefault")}
              alt=""
              width="480"
              height="360"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span
              className="absolute inset-0 m-auto w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
            >
              <IconPlay size={26} />
            </span>
          </button>
          <div className="p-5">
            <p className="text-[13px] font-semibold" style={{ color: "var(--accent)" }}>
              Newest class{season ? `, for the ${season}` : ""}
            </p>
            <p className="mt-1 font-display text-[18px] font-bold leading-snug line-clamp-2">{first.title}</p>
          </div>
          {rest.length > 0 && (
            <ol className="border-t px-3 py-2" style={{ borderColor: "var(--line)" }}>
              {rest.slice(0, 3).map((v, i) => (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => onPlay(v)}
                    className="w-full text-left flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-[var(--tint)]"
                  >
                    <span
                      className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[12px] font-bold tabular-nums"
                      style={{ backgroundColor: "var(--tint)", color: "var(--ink-soft)" }}
                    >
                      {i + 2}
                    </span>
                    <span className="min-w-0 flex-1 text-[14px] font-medium truncate">{v.title}</span>
                    <span style={{ color: "var(--muted)" }}>
                      <IconPlay size={14} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </Tilt>
  );
}

export function Intro({ reviews, onStart, onOpenShelf, videos = [], onPlay, onSeeLessons, onSearch, focus }) {
  const shelves = shelvesFrom(reviews);
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const upcoming = seasonsFrom(videos).find((s) => s.status === "Upcoming");
  const classCount = (subject) => videos.filter((v) => v.subject === subject).length;

  // "#about" and "#faq" land on their section. Runs again once content loads,
  // because the sections move down as it arrives.
  const ready = videos.length > 0 && reviews.length > 0;
  useEffect(() => {
    if (focus) document.getElementById(focus)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [focus, reduce, ready]);

  return (
    <main id="main" className="flex-1">
      {/* Hero */}
      <section className="border-b overflow-clip" style={{ borderColor: "var(--line)" }}>
        <Container className="pt-12 pb-16 sm:pt-20 sm:pb-24 grid gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center">
          <div>
            <h1 className="font-extrabold leading-[0.95] tracking-[-0.04em] text-[clamp(2.75rem,6.2vw,4.6rem)]" style={{ color: "var(--ink)" }}>
              Missed a class?
              <br />
              Hit replay.
            </h1>
            <p className="mt-6 text-[18px] sm:text-[19px] leading-relaxed max-w-[44ch]" style={{ color: "var(--ink-soft)" }}>
              Every free BrainBox class for the Civil Service Exam, kept in one library and sorted by subject, so you can
              rewatch the hard parts until they stick.
            </p>

            <search className="mt-8 block max-w-[560px]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearch(query.trim());
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <label htmlFor="hero-search" className="sr-only">
                  Search topics
                </label>
                <div className="relative flex-1">
                  <span className="absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted)" }}>
                    <IconSearch size={18} />
                  </span>
                  <input
                    id="hero-search"
                    name="q"
                    type="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    placeholder="Try analogy, fractions or RA 6713"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="input ps-11"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Search topics
                </button>
              </form>
            </search>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="button" onClick={onSeeLessons} className="btn btn-secondary btn-sm">
                <IconPlay size={14} /> Watch the newest class
              </button>
              <span className="text-[14px]" style={{ color: "var(--muted)" }}>
                {upcoming
                  ? `${upcoming.videos.length} ${upcoming.videos.length === 1 ? "class" : "classes"} so far for the ${upcoming.label}`
                  : videos.length
                    ? `${videos.length} classes and counting`
                    : ""}
              </span>
            </div>
          </div>

          <NowPlaying videos={videos} onPlay={onPlay} season={upcoming?.label} />
        </Container>
      </section>

      {/* Subjects */}
      <section className="py-16 sm:py-20" aria-labelledby="subjects">
        <Container>
          <SectionHeading
            id="subjects"
            title="Browse by subject"
            description="The five parts of the Civil Service Exam, each with its classes and topic notes."
            action={
              <button type="button" onClick={onStart} className="btn btn-secondary btn-sm">
                All topics <IconArrowRight size={16} />
              </button>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shelves
              .filter((s) => ABOUT_SUBJECT[s.name] || s.items.length)
              .map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => onOpenShelf(s.name)}
                    className="card card-link lift w-full h-full text-left p-6 flex flex-col gap-4"
                  >
                    <span>
                      <span className="flex items-center justify-between gap-3 font-display text-[20px] font-bold" style={{ color: "var(--ink)" }}>
                        {s.name}
                        <span style={{ color: "var(--accent)" }}>
                          <IconArrowRight size={18} />
                        </span>
                      </span>
                      <span className="block mt-1.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                        {ABOUT_SUBJECT[s.name] || "Extra topics from BrainBox."}
                      </span>
                    </span>
                    <span className="mt-auto flex flex-wrap gap-2">
                      <span className="badge">
                        {s.items.length} {s.items.length === 1 ? "topic" : "topics"}
                      </span>
                      {classCount(s.name) > 0 && (
                        <span className="badge">
                          {classCount(s.name)} {classCount(s.name) === 1 ? "class" : "classes"}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </Container>
      </section>

      {/* Newest classes */}
      {videos.length > 1 && (
        <section className="py-16 sm:py-20 border-y" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }} aria-labelledby="newest">
          <Container>
            <SectionHeading
              id="newest"
              title="Newest classes"
              description="Straight from BrainBox's live streams."
              action={
                <button type="button" onClick={onSeeLessons} className="btn btn-secondary btn-sm">
                  All {videos.length} classes <IconArrowRight size={16} />
                </button>
              }
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {videos.slice(0, 6).map((v) => (
                <VideoCard key={v.id} video={v} onPlay={onPlay} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* How it works */}
      <section className="py-16 sm:py-20" aria-labelledby="how">
        <Container>
          <SectionHeading id="how" title="How reView works" />
          <ol className="grid gap-4 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="card p-6">
                <span className="font-display text-[2.5rem] font-extrabold leading-none" style={{ color: "var(--accent)" }}>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-[20px] font-bold" style={{ color: "var(--ink)" }}>
                  {t}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {d}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 py-16 sm:py-20 border-t" style={{ borderColor: "var(--line)" }} aria-labelledby="about-title">
        <Container className="grid gap-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-2 items-start">
          <div>
            <h2 id="about-title" className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight">
              Learning material, not a course
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
              <p>
                BrainBox Tutorial and Review Center streams free classes for the Civil Service Exam, Professional and
                Sub-Professional, on its YouTube channel. reView keeps all of them in one place.
              </p>
              <p>
                There's nothing to enroll in and nothing to pay. Each class is filed under its subject and the exam it
                prepares for, with topic notes that say what it covered.
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4">
            {[
              ["Price", "Free, always"],
              ["Account", "None needed"],
              ["Subjects", "All five CSE parts"],
              ["New classes", "Added on their own"],
            ].map(([k, v]) => (
              <div key={k} className="card p-5">
                <dt className="text-[13px]" style={{ color: "var(--muted)" }}>
                  {k}
                </dt>
                <dd className="mt-1 font-display text-[18px] font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* FAQs */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-20 border-t" style={{ borderColor: "var(--line)" }} aria-labelledby="faq-title">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 id="faq-title" className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight">
            Questions, answered
          </h2>
          <div className="card divide-y" style={{ borderColor: "var(--line)" }}>
            {FAQS.map(([q, a]) => (
              <details key={q} name="faq" className="faq px-5 sm:px-6 py-4" style={{ borderColor: "var(--line)" }}>
                <summary className="flex items-center gap-4 font-display text-[17px] font-bold">{q}</summary>
                <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                  {a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Closing panel */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div
            className="rounded-[28px] px-6 py-14 sm:p-16 grid gap-8 md:grid-cols-[1fr_auto] items-center"
            style={{ backgroundColor: "var(--accent)", color: "#fff" }}
          >
            <div>
              <h2 className="text-[2rem] sm:text-[2.75rem] font-extrabold leading-[1.05]">The exam won't wait. Press play.</h2>
              <p className="mt-3 text-[17px] max-w-[48ch]" style={{ color: "#f4dcdc" }}>
                Start with the newest class, or pick the subject you're least sure of.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => videos[0] && onPlay(videos[0])} className="btn btn-light">
                <IconPlay size={16} /> Play the newest class
              </button>
              <button type="button" onClick={onStart} className="btn" style={{ border: "1px solid rgb(255 255 255 / 0.5)", color: "#fff" }}>
                Browse topics
              </button>
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
}
