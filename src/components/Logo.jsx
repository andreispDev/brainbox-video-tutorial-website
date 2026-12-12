import { motion } from "framer-motion";

/**
 * The Eligibook mark: an open book with a passing check. The same drawing is
 * public/favicon.svg, so the tab icon and the logo always match.
 * On first show the check draws itself; it nudges when hovered.
 */
export function Logo({ size = 32, animate = true }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      className="shrink-0"
      whileHover={animate ? { rotate: -4, scale: 1.06 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      <rect width="64" height="64" rx="15" fill="#7b1113" />
      <path d="M32 24c-6-4.2-13.5-5.2-21-4v27c7.5-1.2 15 0 21 4z" fill="#fbf7ef" />
      <path d="M32 24c6-4.2 13.5-5.2 21-4v27c-7.5-1.2-15 0-21 4z" fill="#f0dcdc" />
      <path d="M32 24v27" stroke="#c4a2a3" strokeWidth="1.2" />
      <path
        d="M15 27.5c4-.5 8 0 12 1.8M15 33c4-.5 8 0 12 1.8M15 38.5c4-.5 8 0 12 1.8"
        stroke="#c4a2a3"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <motion.path
        d="M35 33.5l6.5 7L55 15"
        stroke="#f2b233"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={animate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}

/** Logo plus the name, for headers. */
export function Brand({ size = 30, showName = true }) {
  return (
    <span className="flex items-center gap-2.5">
      <Logo size={size} />
      {showName && (
        <span className="font-book text-xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          Eligibook
        </span>
      )}
    </span>
  );
}
