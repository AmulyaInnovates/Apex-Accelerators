"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 30 });

  return (
    <motion.div
      className="fixed left-0 top-0 z-[101] h-[3px] w-full origin-left"
      style={{ scaleX }}
      aria-hidden="true"
    >
      <div className="h-full w-full bg-gradient-to-r from-green via-glow to-accent shadow-[0_0_12px_rgba(176,138,85,0.5)]" />
    </motion.div>
  );
}
