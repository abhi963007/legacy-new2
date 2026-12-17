import { motion, useReducedMotion } from "motion/react";
import { LOGO_PATHS } from "./logoPaths";

const EASE_OUT = [0.25, 1, 0.5, 1];

/**
 * The Legacey logo symbol in currentColor.
 * The eight petals fade and scale in one after another on load, and the whole
 * mark turns a quarter-turn when hovered.
 */
export default function LogoMark({ className, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ overflow: "visible" }}
      whileHover={reduce ? undefined : { rotate: 45 }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      {LOGO_PATHS.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="currentColor"
          initial={reduce ? false : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: delay + i * 0.08 }}
          style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
        />
      ))}
    </motion.svg>
  );
}
