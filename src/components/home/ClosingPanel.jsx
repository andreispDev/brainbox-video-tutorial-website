import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/ease";
import { Container } from "../ui";
import { IconPlay } from "../icons";
import { Logo } from "../Logo";

/** Last call to action at the bottom of the home page. */
export function ClosingPanel({ videos, onPlay, onStart }) {
  const reduce = useReducedMotion();
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div
          className="relative overflow-hidden rounded-[28px] px-6 py-14 sm:p-16 grid gap-8 md:grid-cols-[1fr_auto] items-center"
          style={{ backgroundColor: "var(--accent)", color: "#fff", perspective: 900 }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute -right-10 -bottom-16 sm:right-8 sm:-bottom-24 opacity-[0.12] pointer-events-none"
            initial={reduce ? false : { rotateY: -70, rotate: -20, opacity: 0 }}
            whileInView={{ rotateY: -18, rotate: -8, opacity: 0.12 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Logo size={340} color="#fff" />
          </motion.span>
          <div className="relative">
            <h2 className="text-[2rem] sm:text-[2.75rem] font-extrabold leading-[1.05]">The exam won't wait. Press play.</h2>
            <p className="mt-3 text-[17px] max-w-[48ch]" style={{ color: "#f4dcdc" }}>
              Start with the newest class, or pick the subject you're least sure of.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-3">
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
  );
}
