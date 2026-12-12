import { AnimatePresence, motion } from "framer-motion";

/**
 * When a book is pulled from the shelf, it swings open in the middle of the
 * screen before the shelf opens. `book` is { name, color } or null.
 */
export function BookOpening({ book, onOpened }) {
  return (
    <AnimatePresence>
      {book && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{ backgroundColor: "color-mix(in srgb, var(--bg) 85%, transparent)", perspective: 1400 }}
          aria-live="polite"
        >
          <span className="sr-only">Opening {book.name}</span>
          <motion.div
            className="relative"
            style={{ width: 200, height: 270, transformStyle: "preserve-3d" }}
            initial={{ scale: 0.6, y: 40, rotateX: 12 }}
            animate={{ scale: 1, y: 0, rotateX: 0, x: 100 }}
            transition={{ type: "spring", stiffness: 180, damping: 20 }}
          >
            {/* Right page (revealed as the cover opens) */}
            <div
              className="absolute inset-0 rounded-r-md p-6 flex flex-col justify-center gap-3"
              style={{ backgroundColor: "#fbf7ef", boxShadow: "0 20px 50px -20px rgba(42,18,20,.5)" }}
            >
              <p className="font-book text-[13px]" style={{ color: "var(--muted)" }}>
                Now opening
              </p>
              <p className="font-book text-2xl font-bold leading-tight" style={{ color: "var(--ink)" }}>
                {book.name}
              </p>
              {[0.9, 0.75, 0.85, 0.6].map((w, i) => (
                <motion.span
                  key={i}
                  className="block h-[3px] rounded-full"
                  style={{ width: `${w * 100}%`, backgroundColor: "var(--line-strong)", transformOrigin: "left" }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.45 + i * 0.08, duration: 0.3 }}
                />
              ))}
            </div>

            {/* The cover, hinged on the left edge: outside face, then the inside face. */}
            <motion.div
              className="absolute inset-0"
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: -165 }}
              transition={{ delay: 0.2, duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
              onAnimationComplete={onOpened}
            >
              <div
                className="absolute inset-0 rounded-md flex items-center justify-center"
                style={{ backgroundColor: book.color, color: "var(--accent-ink)", backfaceVisibility: "hidden" }}
              >
                <span className="font-book text-xl font-bold text-center px-4">{book.name}</span>
              </div>
              <div
                className="absolute inset-0 rounded-md"
                style={{ backgroundColor: "#f3ebe0", transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
