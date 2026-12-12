import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Dewey's colors: a brown owl with amber eyes, navy glasses (BrainBox) and a maroon book.
const C = {
  line: "#3b2a1e",
  body: "#8a5a3b",
  wing: "#6e4429",
  belly: "#ecd8bb",
  face: "#f5e9d6",
  eye: "#f2b233",
  beak: "#e8892b",
  glasses: "#1f3a8a",
  book: "#7b1113",
  pages: "#fbf7ef",
  cap: "#1b2238",
  tassel: "#f2b233",
};

/** Dewey — the owl librarian. */
export function Owl({ size = 72, blink = false, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-3 -8 72 72"
      stroke={C.line}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* ear tufts */}
      <path d="M17 17 14 7l9 5z" fill={C.wing} />
      <path d="M47 17l3-10-9 5z" fill={C.wing} />
      {/* body */}
      <path d="M14 22c0-8 8-12 18-12s18 4 18 12v18c0 10-8 17-18 17S14 50 14 40z" fill={C.body} />
      {/* belly */}
      <path d="M21 38c0-5 5-7 11-7s11 2 11 7v4c0 7-5 12-11 12s-11-5-11-12z" fill={C.belly} />
      {/* chest feathers */}
      <path d="M26 41c2 1.5 4 1.5 6 0 2 1.5 4 1.5 6 0" fill="none" stroke={C.body} />
      <path d="M28 47c1.4 1 2.6 1 4 0 1.4 1 2.6 1 4 0" fill="none" stroke={C.body} />
      {/* wings */}
      <path d="M14 30c-4 5-4 13 3 18 1-6 1-12-3-18z" fill={C.wing} />
      <path d="M50 30c4 5 4 13-3 18-1-6-1-12 3-18z" fill={C.wing} />
      {/* face discs */}
      <circle cx="24.5" cy="25" r="6.5" fill={C.face} stroke="none" />
      <circle cx="39.5" cy="25" r="6.5" fill={C.face} stroke="none" />
      {/* eyes */}
      {blink ? (
        <path d="M21.5 25.5h6M36.5 25.5h6" fill="none" strokeWidth="1.8" />
      ) : (
        <>
          <circle cx="24.5" cy="25" r="3.6" fill={C.eye} />
          <circle cx="39.5" cy="25" r="3.6" fill={C.eye} />
          <circle cx="25" cy="25" r="1.7" fill={C.line} stroke="none" />
          <circle cx="40" cy="25" r="1.7" fill={C.line} stroke="none" />
          <circle cx="25.7" cy="24.2" r="0.6" fill="#fff" stroke="none" />
          <circle cx="40.7" cy="24.2" r="0.6" fill="#fff" stroke="none" />
        </>
      )}
      {/* round reading glasses */}
      <circle cx="24.5" cy="25" r="6.5" fill="none" stroke={C.glasses} strokeWidth="1.8" />
      <circle cx="39.5" cy="25" r="6.5" fill="none" stroke={C.glasses} strokeWidth="1.8" />
      <path d="M31 25h2" fill="none" stroke={C.glasses} strokeWidth="1.8" />
      {/* beak */}
      <path d="M30 31.5l2 3.5 2-3.5z" fill={C.beak} />
      {/* feet */}
      <path d="M27 56v2.5M30 56v2.5M34 56v2.5M37 56v2.5" fill="none" stroke={C.beak} strokeWidth="1.6" />
      {/* maroon book */}
      <rect x="10" y="58.5" width="44" height="5" rx="1" fill={C.book} />
      <path d="M13 60.3h38" fill="none" stroke={C.pages} strokeWidth="1.1" />
      {/* rolled diploma with a maroon ribbon, held by the right wing */}
      <g transform="rotate(-28 55 42)">
        <rect x="46" y="39" width="18" height="6.5" rx="3.2" fill={C.pages} />
        <ellipse cx="62.6" cy="42.25" rx="1.6" ry="3.2" fill={C.belly} />
        <rect x="53" y="38.6" width="2.6" height="7.3" fill={C.book} stroke="none" />
        <path d="M54.3 45.9l-1.6 4M54.3 45.9l1.6 4" fill="none" stroke={C.book} strokeWidth="1.3" />
      </g>
      {/* graduation cap */}
      <path d="M21.5 5v5.5c0 2 4.7 3.5 10.5 3.5s10.5-1.5 10.5-3.5V5" fill={C.cap} />
      <path d="M32 -5 53 2 32 9 11 2z" fill={C.cap} />
      <circle cx="32" cy="2" r="1.1" fill={C.tassel} stroke="none" />
      <path d="M32 2 48 4.5v7" fill="none" stroke={C.tassel} strokeWidth="1.2" />
      <path d="M46.6 11.5h2.8l.6 4h-4z" fill={C.tassel} strokeWidth="0.8" />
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
