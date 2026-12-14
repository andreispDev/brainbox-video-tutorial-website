import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "../lib/ease";

// Motion that plays once, when something first comes into view. Nothing loops,
// and everything stays still for people who ask for reduced motion.


/** Fades and lifts its child in the first time it scrolls into view. */
export function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

const group = { hidden: {}, shown: { transition: { staggerChildren: 0.07 } } };
const piece = {
  hidden: { opacity: 0, y: 28, rotateX: -12 },
  shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: EASE } },
};

/** A list whose items come in one after another, tipping up from slightly below. */
export function Stagger({ children, className = "", as = "ul" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={{ perspective: 1000 }}
      variants={group}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className = "", as = "li" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={piece}>
      {children}
    </Tag>
  );
}

/** Counts up to `value` once it's on screen. */
export function CountUp({ value, duration = 900 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen || reduce) return;
    let raf;
    const start = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduce, value, duration]);
  return <span ref={ref} className="tabular-nums">{reduce ? value : n}</span>;
}

/** An icon on a raised 3D tile. Straightens up when its `.group` parent is hovered. */
export function Tile3D({ children, size = 52, tone = "accent" }) {
  return (
    <span className={`tile3d tile3d-${tone}`} style={{ width: size, height: size }} aria-hidden="true">
      {children}
    </span>
  );
}
