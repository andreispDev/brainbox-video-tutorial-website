import { motion } from "framer-motion";
import { shelvesFrom } from "../lib/topics";
import { Mascot } from "./Mascot";
import { IconGlasses } from "./icons";
import { ThemeSwitcher } from "./ThemeSwitcher";

// The five parts of the Civil Service Exam, as listed on the reviewer cover.
const FALLBACK = [
  "Verbal Ability",
  "Analytical Ability",
  "Clerical Ability",
  "Numerical Ability",
  "General Information",
].map((name) => ({ name, items: [] }));

export function Intro({ reviews, loading, onStart, onOpenShelf }) {
  const shelves = reviews.length ? shelvesFrom(reviews) : FALLBACK;
  const weeks = new Set(reviews.map((r) => r.week).filter(Boolean)).size;

  return (
    <main className="min-h-screen flex flex-col">
      {/* Navy band, like the top of the reviewer cover */}
      <header style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}>
        <div className="max-w-5xl mx-auto px-5 h-[68px] flex items-center gap-4">
          <div className="leading-none">
            <p className="font-wide text-[19px] font-black">BRAINBOX</p>
            <p className="text-[10.5px] tracking-[0.18em] mt-1 opacity-80">TUTORIAL AND REVIEW CENTER</p>
          </div>
          <div className="ml-auto rounded-full" style={{ backgroundColor: "var(--surface)" }}>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Cover */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
        <div
          className="hex-pattern absolute inset-x-0 bottom-0 h-[70%] pointer-events-none"
          style={{
            WebkitMaskImage: "linear-gradient(to top, black 10%, transparent)",
            maskImage: "linear-gradient(to top, black 10%, transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
          style={{ background: "linear-gradient(to top, var(--sky), transparent)", opacity: 0.6 }}
          aria-hidden="true"
        />

        <div className="relative max-w-5xl mx-auto px-5 pt-14 sm:pt-20 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h1 className="font-book font-black leading-[0.92]" style={{ color: "var(--accent)" }}>
              <span className="block text-[3rem] sm:text-[5.2rem]">CIVIL SERVICE</span>
              <span className="block mt-3 text-[12px] sm:text-[15px] font-extrabold tracking-[0.08em]" style={{ color: "var(--ink)" }}>
                PROFESSIONAL &amp; SUB-PROFESSIONAL
              </span>
              <span className="font-wide block mt-2 text-[1.35rem] sm:text-[2.2rem] font-extrabold" style={{ color: "var(--ink)" }}>
                EXAM REVIEWER
              </span>
            </h1>

            <div className="mt-6 flex items-center justify-center gap-3" style={{ color: "var(--accent-2)" }}>
              <span className="h-[2px] w-10" style={{ backgroundColor: "var(--accent-2)" }} />
              <IconGlasses size={30} />
              <span className="h-[2px] w-10" style={{ backgroundColor: "var(--accent-2)" }} />
            </div>
          </motion.div>

          {/* Subjects, stacked like the cover. Each one opens its shelf. */}
          <ul className="mt-6 space-y-1" aria-label="Subjects">
            {shelves.map((s) => (
              <li key={s.name}>
                <button
                  onClick={() => onOpenShelf(s.name)}
                  className="group italic font-bold text-[15px] sm:text-[17px] tracking-[0.06em] uppercase px-2 rounded"
                  style={{ color: "var(--ink-soft)" }}
                >
                  <span className="group-hover:underline underline-offset-4" style={{ textDecorationColor: "var(--accent-2)" }}>
                    {s.name}
                  </span>
                  {s.items.length > 0 && (
                    <span className="not-italic font-semibold text-[13px] ml-2" style={{ color: "var(--accent-2)" }}>
                      {s.items.length}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-8 mx-auto max-w-[52ch] text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            The BrainBox reviewer, online. Every week's topics for the Civil Service Exam are filed by subject,
            so you know what to study, when, and where to find the material.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3">
            <button
              onClick={onStart}
              className="h-12 px-8 rounded-full text-base font-bold transition-transform active:scale-[0.98]"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
            >
              Start reviewing
            </button>
            <p className="text-[15px]" style={{ color: "var(--muted)" }}>
              {loading
                ? "Loading topics…"
                : reviews.length
                  ? `${reviews.length} topics in ${shelves.length} subjects${weeks ? ` across ${weeks} weeks` : ""}`
                  : "No topics yet. Add the first one inside."}
            </p>
          </div>
        </div>
        {/* Maroon edge, the UP touch */}
        <div className="relative h-2" style={{ backgroundColor: "var(--accent-2)" }} />
      </section>

      <section className="flex-1" style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-5xl mx-auto px-5 py-12 grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-book text-2xl font-extrabold" style={{ color: "var(--ink)" }}>
              How to use this reviewer
            </h2>
            <ol className="mt-5 space-y-4">
              {[
                ["Pick a subject.", "Verbal, Analytical, Clerical, Numerical and General Information each have their own shelf."],
                ["Open a topic card.", "It tells you what to review, the week and day it's scheduled, and links to the material."],
                ["Come back anytime.", "Cards you've opened wait for you under Recently opened."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span
                    className="font-book shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-extrabold"
                    style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
                  >
                    {i + 1}
                  </span>
                  <p className="text-[17px] leading-snug pt-1" style={{ color: "var(--ink-soft)" }}>
                    <strong style={{ color: "var(--ink)" }}>{t}</strong> {d}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:pt-2">
            <Mascot
              tips={[
                "Hoo! I'm Dewey, your review buddy. Tap me any time for a study tip.",
                "Not sure where to begin? Start with this week's subject and one card.",
                "Read a card, close it, then explain it out loud. That's how it sticks.",
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
