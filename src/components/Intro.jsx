import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { seasonsFrom } from "../lib/seasons";
import { Hero } from "./home/Hero";
import { SubjectGrid } from "./home/SubjectGrid";
import { NewestClasses } from "./home/NewestClasses";
import { HowItWorks } from "./home/HowItWorks";
import { About } from "./home/About";
import { Faq } from "./home/Faq";
import { ClosingPanel } from "./home/ClosingPanel";

/** The home page, built from its sections in components/home. */
export function Intro({ reviews, onStart, onOpenShelf, videos = [], onPlay, onSeeLessons, onSearch, focus }) {
  const reduce = useReducedMotion();
  const upcoming = seasonsFrom(videos).find((s) => s.status === "Upcoming");

  // "#about" and "#faq" land on their section. Runs again once content loads,
  // because the sections move down as it arrives.
  const ready = videos.length > 0 && reviews.length > 0;
  useEffect(() => {
    if (focus) document.getElementById(focus)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }, [focus, reduce, ready]);

  return (
    <main id="main" className="flex-1">
      <Hero videos={videos} upcoming={upcoming} onPlay={onPlay} onSeeLessons={onSeeLessons} onSearch={onSearch} />
      <SubjectGrid reviews={reviews} videos={videos} onStart={onStart} onOpenShelf={onOpenShelf} />
      <NewestClasses videos={videos} onPlay={onPlay} onSeeLessons={onSeeLessons} />
      <HowItWorks />
      <About />
      <Faq />
      <ClosingPanel videos={videos} onPlay={onPlay} onStart={onStart} />
    </main>
  );
}
