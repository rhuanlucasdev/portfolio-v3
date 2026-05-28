import type { Variants } from "framer-motion";

export const premiumEase = [0.16, 1, 0.3, 1] as const;

export const viewport = {
  once: true,
  amount: 0.28,
} as const;

export const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: premiumEase },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.8, ease: premiumEase },
  },
};

export const lineReveal: Variants = {
  hidden: { opacity: 0, y: "105%" },
  show: {
    opacity: 1,
    y: "0%",
    transition: { duration: 1, ease: premiumEase },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.04, clipPath: "inset(12% 0% 12% 0%)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.2, ease: premiumEase },
  },
};

export const borderRevealX: Variants = {
  hidden: { scaleX: 0 },
  show: {
    scaleX: 1,
    transition: { duration: 1, ease: premiumEase },
  },
};

export const borderRevealY: Variants = {
  hidden: { scaleY: 0 },
  show: {
    scaleY: 1,
    transition: { duration: 1, ease: premiumEase },
  },
};

export const slowScale: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: premiumEase },
  },
};
