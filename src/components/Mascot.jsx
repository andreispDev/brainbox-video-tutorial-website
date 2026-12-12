import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** Dewey — the owl librarian. Line drawing, one color. */
export function Owl({ size = 72, blink = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* ear tufts + head/body */}
      <path d="M17 16 14 7l9 5" />
      <path d="M47 16l3-9-9 5" />
      <path d="M14 22c0-8 8-12 18-12s18 4 18 12v18c0 11-8 18-18 18S14 51 14 40z" />
      {/* round reading glasses */}
      <circle cx="24.5" cy="25" r="6" />
      <circle cx="39.5" cy="25" r="6" />
      <path d="M30.5 25h3" />
      {/* eyes */}
      {blink ? (
        <>
          <path d="M22 25.5h5M37 25.5h5" />
        </>
      ) : (
        <>
          <circle cx="24.5" cy="25" r="1.8" fill="currentColor" />
          <circle cx="39.5" cy="25" r="1.8" fill="currentColor" />
        </>
      )}
      {/* beak */}
      <path d="M30 32l2 3 2-3z" />
      {/* chest feathers */}
      <path d="M26 42c2 1.5 4 1.5 6 0 2 1.5 4 1.5 6 0" />
      <path d="M28 48c1.4 1 2.6 1 4 0 1.4 1 2.6 1 4 0" />
      {/* wings */}
      <path d="M14 34c-3 4-3 10 2 14" />
      <path d="M50 34c3 4 3 10-2 14" />
      {/* feet on a book */}
      <path d="M26 58v2M38 58v2" />
      <path d="M12 60h40" />
    </svg>
  );
}

const DEFAULT_TIPS = [
  "Hoo! I'm Dewey. Each Civil Service Exam subject has its own shelf. Pick one to start.",
  "Open a card to see exactly what to review, its week and day, and a study link.",
  "Topics you open land in Recently opened, so you can pick up where you left off.",
  "Press / to jump to search. Try a word from your notes, like 'percent' or 'analogy'.",
  "Short sessions stick better. Review one card, close it, explain it out loud.",
];

export function Mascot({ tips = DEFAULT_TIPS, compact = false }) {
  const [i, setI] = useState(0);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 4200);
    return () => clearInterval(t);
  }, []);

  const next = () => setI((n) => (n + 1) % tips.length);

  return (
    <div className={`flex items-end gap-3 ${compact ? "" : "max-w-sm"}`}>
      <button
        type="button"
        onClick={next}
        aria-label="Ask Dewey for another tip"
        title="Ask Dewey for another tip"
        className="shrink-0 rounded-full p-1 transition-transform hover:-rotate-6 active:scale-95"
        style={{ color: "var(--accent)" }}
      >
        <Owl size={compact ? 52 : 76} blink={blink} />
      </button>
      <div
        className="relative rounded-2xl rounded-bl-sm px-4 py-3 text-[15px] leading-snug"
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--line)",
          color: "var(--ink-soft)",
        }}
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {tips[i]}
          </motion.p>
        </AnimatePresence>
        <button
          type="button"
          onClick={next}
          className="mt-1.5 text-[13px] font-medium underline underline-offset-2"
          style={{ color: "var(--muted)" }}
        >
          Next tip ({i + 1}/{tips.length})
        </button>
      </div>
    </div>
  );
}
