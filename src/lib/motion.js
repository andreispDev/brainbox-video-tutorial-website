// Shared motion presets. MotionConfig in main.jsx turns movement off for people
// who ask their system for reduced motion.
export const ease = [0.22, 1, 0.36, 1]; // quick start, gentle stop

export const listStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};
