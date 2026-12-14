import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { thumbnailOf } from "../../lib/youtube";
import { EASE } from "../../lib/ease";
import { IconGeneral, IconNumerical, IconPlay, IconRepeat, IconVerbal } from "../icons";
import { Tile3D } from "../motion";

/** Something that floats in front of the hero card at its own depth, so it shifts as the card tilts. */
function Float({ z, delay, className, children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute pointer-events-none ${className}`}
      style={{ z }}
      initial={reduce ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Tilts its child toward the pointer in 3D. Still for people who prefer reduced motion. */
function Tilt({ children }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 160, damping: 18 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 160, damping: 18 });
  return (
    <motion.div
      style={{ perspective: 1200 }}
      initial={reduce ? false : { opacity: 0, rotateY: -28, x: 60 }}
      animate={{ opacity: 1, rotateY: 0, x: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
    >
      <motion.div
        onPointerMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => (x.set(0), y.set(0))}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** The hero's right side: the newest class as a player, with what comes next under it. */
export function NowPlaying({ videos, onPlay, season }) {
  const [first, ...rest] = videos;
  if (!first) return <div className="card aspect-[4/3]" aria-hidden="true" />;
  return (
    <Tilt>
      <div className="relative" style={{ transformStyle: "preserve-3d" }}>
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[28px] translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6"
          style={{ backgroundColor: "var(--accent)" }}
        />
        <div className="relative card overflow-hidden" style={{ borderRadius: "var(--radius-panel)", boxShadow: "0 40px 70px -40px rgb(28 19 20 / 0.55)" }}>
          <button type="button" onClick={() => onPlay(first)} className="group relative block w-full aspect-video" aria-label={`Play ${first.title}`}>
            <img
              src={thumbnailOf(first.youtube_id, "hqdefault")}
              alt=""
              width="480"
              height="360"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span
              className="play-pop absolute inset-0 m-auto w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
              style={{ backgroundColor: "var(--accent)", color: "#fff" }}
            >
              <IconPlay size={26} />
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ backgroundColor: "rgb(255 255 255 / 0.35)" }} aria-hidden="true">
              <motion.span
                className="block h-full"
                style={{ backgroundColor: "var(--accent)", originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 0.38 }}
                transition={{ duration: 1.4, ease: EASE, delay: 1 }}
              />
            </span>
          </button>
          <div className="p-5">
            <p className="text-[13px] font-semibold" style={{ color: "var(--accent)" }}>
              Newest class{season ? `, for the ${season}` : ""}
            </p>
            <p className="mt-1 font-display text-[18px] font-bold leading-snug line-clamp-2">{first.title}</p>
          </div>
          {rest.length > 0 && (
            <ol className="border-t px-3 py-2" style={{ borderColor: "var(--line)" }}>
              {rest.slice(0, 3).map((v, i) => (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => onPlay(v)}
                    className="w-full text-left flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-[var(--tint)]"
                  >
                    <span
                      className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[12px] font-bold tabular-nums"
                      style={{ backgroundColor: "var(--tint)", color: "var(--ink-soft)" }}
                    >
                      {i + 2}
                    </span>
                    <span className="min-w-0 flex-1 text-[14px] font-medium truncate">{v.title}</span>
                    <span style={{ color: "var(--muted)" }}>
                      <IconPlay size={14} />
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>
        <Float z={70} delay={0.9} className="-left-5 sm:-left-9 top-[38%]">
          <Tile3D size={58}>
            <IconVerbal size={26} />
          </Tile3D>
        </Float>
        <Float z={110} delay={1.05} className="-right-3 sm:-right-7 -top-6">
          <Tile3D size={50} tone="light">
            <IconNumerical size={22} />
          </Tile3D>
        </Float>
        <Float z={90} delay={1.2} className="right-6 -bottom-7 hidden sm:block">
          <span className="badge badge-gold shadow-lg !text-[13px] !py-1.5 !px-3">
            <IconRepeat size={14} /> Replay anytime
          </span>
        </Float>
        <Float z={50} delay={1.35} className="-left-4 -bottom-5 hidden sm:block">
          <Tile3D size={44} tone="light">
            <IconGeneral size={20} />
          </Tile3D>
        </Float>
      </div>
    </Tilt>
  );
}
