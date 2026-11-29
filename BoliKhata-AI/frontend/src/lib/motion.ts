import type { Transition, Variants } from "framer-motion";

export const BK_TRANSITION: Transition = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1],
};

export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: BK_TRANSITION },
  exit: { opacity: 0, y: 4, transition: { duration: 0.14 } },
};

export const modalScale: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: BK_TRANSITION },
  exit: { opacity: 0, scale: 0.97, transition: { duration: 0.14 } },
};
