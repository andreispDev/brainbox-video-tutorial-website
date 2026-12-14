import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/ease";
import { Container } from "../ui";
import { IconPlay, IconSearch } from "../icons";
import { Logo } from "../Logo";
import { CountUp, Reveal } from "../motion";
import { NowPlaying } from "./NowPlaying";

/** Headline, topic search and the newest class. */
export function Hero({ videos, upcoming, onPlay, onSeeLessons, onSearch }) {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  return (
    <section className="border-b overflow-clip" style={{ borderColor: "var(--line)" }}>
      <Container className="pt-12 pb-16 sm:pt-20 sm:pb-24 grid gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center">
        <div>
          <h1 className="font-extrabold leading-[0.95] tracking-[-0.04em] text-[clamp(2.75rem,6.2vw,4.6rem)]" style={{ color: "var(--ink)" }}>
            {["Missed a class?", "Hit replay."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.12 }}
                >
                  {line}
                  {i === 1 && (
                    <motion.span
                      className="inline-block align-baseline ms-3 translate-y-[0.06em]"
                      initial={reduce ? false : { rotate: -120, scale: 0 }}
                      animate={{ rotate: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.7 }}
                    >
                      <Logo size={56} className="w-[0.72em] h-[0.72em]" />
                    </motion.span>
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          <Reveal delay={0.35} y={16}>
          <p className="mt-6 text-[18px] sm:text-[19px] leading-relaxed max-w-[44ch]" style={{ color: "var(--ink-soft)" }}>
            Every free BrainBox class for the Civil Service Exam, kept in one library and sorted by subject, so you can
            rewatch the hard parts until they stick.
          </p>
          </Reveal>

          <Reveal delay={0.5} y={16}>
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
              {upcoming ? (
                <>
                  <CountUp value={upcoming.videos.length} /> {upcoming.videos.length === 1 ? "class" : "classes"} so far for the{" "}
                  {upcoming.label}
                </>
              ) : videos.length ? (
                <>
                  <CountUp value={videos.length} /> classes and counting
                </>
              ) : (
                ""
              )}
            </span>
          </div>
          </Reveal>
        </div>

        <NowPlaying videos={videos} onPlay={onPlay} season={upcoming?.label} />
      </Container>
    </section>
  );
}
