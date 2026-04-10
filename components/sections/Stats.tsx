"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { SectionShell } from "@/components/sections/SectionShell";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  icon: string;
};

const STATS: Stat[] = [
  { value: 130, suffix: "", label: "KM/H TOP SPEED", icon: "⚡" },
  { value: 6, suffix: "", label: "TEAM MEMBERS", icon: "👥" },
  { value: 4, suffix: "", label: "SUBSYSTEMS", icon: "⚙️" },
  { value: 200, suffix: "+", label: "HOURS OF WORK", icon: "🔧" },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;
    ref.current = 0;

    const duration = 2000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * value);

      if (current !== ref.current) {
        ref.current = current;
        setDisplay(current);
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      {display}{suffix}
    </span>
  );
}

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <SectionShell id="stats" kicker="PERFORMANCE" title="Numbers that define us." sectionNumber="02">
      <div ref={containerRef} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: i * 0.12,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="group perspective-1000"
          >
            <div className="glass-panel relative overflow-hidden rounded-sm p-6 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(176,138,85,0.15)]">
              {/* Racing stripe accent */}
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-glow via-glow/50 to-transparent" />

              {/* Background glow */}
              <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-glow/5 blur-xl transition-all duration-500 group-hover:bg-glow/15" />

              <div className="relative">
                <div className="text-2xl">{stat.icon}</div>
                <div className="mt-4 font-heading text-[clamp(2rem,4vw,3.5rem)] font-black leading-none tracking-wider text-highlight">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={isInView} />
                </div>
                <div className="mt-3 h-px w-12 bg-glow/40" />
                <div className="mt-3 font-mono text-[10px] tracking-[0.28em] text-lane/70">
                  {stat.label}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
