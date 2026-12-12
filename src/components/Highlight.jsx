import { motion } from "framer-motion";

/**
 * A keyword with a hand-drawn marker stroke behind it. The stroke sweeps in from
 * the left the first time it scrolls into view, like someone highlighting a reviewer.
 */
export function Highlight({ children, delay = 0.4, color = "#f2b233" }) {
  return (
    <span className="mark">
      <motion.svg
        viewBox="0 0 200 24"
        preserveAspectRatio="none"
        aria-hidden="true"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] }}
      >
        <path
          d="M3 14.5C35 8.5 70 9 104 9.8c31 .7 63 1.6 93-1.8-1 4.4-.3 8.8 1.2 12.6-33 2.6-66 1.4-98.5 1.3C66 21.8 34 22.4 2.5 21.8 1.6 19.4 2 16.9 3 14.5z"
          fill={color}
          fillOpacity="0.62"
        />
      </motion.svg>
      {children}
    </span>
  );
}
