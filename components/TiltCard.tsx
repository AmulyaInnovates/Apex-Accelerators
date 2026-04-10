"use client";

import { ReactNode, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

type Props = {
  className?: string;
  children: ReactNode;
  intensity?: number;
};

export function TiltCard({ className, children, intensity = 7 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xs = useSpring(x, { stiffness: 220, damping: 22, mass: 0.4 });
  const ys = useSpring(y, { stiffness: 220, damping: 22, mass: 0.4 });

  const rotateX = useTransform(ys, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [-intensity, intensity]);
  const lift = useTransform(ys, [-0.5, 0.5], [10, -10]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ perspective: 1000 }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
        x.set(Math.max(-0.5, Math.min(0.5, nx)));
        y.set(Math.max(-0.5, Math.min(0.5, ny)));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          y: lift,
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
