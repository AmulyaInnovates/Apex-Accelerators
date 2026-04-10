"use client";

import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";
import { TiltCard } from "@/components/TiltCard";

const values = [
  {
    title: "Speed",
    meta: "Response time, iteration time, lap time.",
    icon: "🏎️",
    accent: "bg-green",
  },
  {
    title: "Engineering",
    meta: "CAD to track with accountable decisions.",
    icon: "⚙️",
    accent: "bg-glow",
  },
  {
    title: "Precision",
    meta: "Tolerances, repeatability, control loops.",
    icon: "🎯",
    accent: "bg-accent",
  },
  {
    title: "Innovation",
    meta: "Push limits; test reality; upgrade fast.",
    icon: "💡",
    accent: "bg-green",
  },
];

export function Values() {
  return (
    <SectionShell id="values" kicker="VALUES" title="What we optimize for. Every day." sectionNumber="05">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Principles sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4"
        >
          <div className="glass-panel rounded-sm p-6">
            <div className="flex items-center gap-3">
              <div className="h-1 w-6 bg-glow" />
              <div className="font-mono text-xs tracking-[0.3em] text-glow">PRINCIPLES</div>
            </div>
            <p className="mt-4 text-pretty font-body text-sm leading-relaxed text-highlight/70">
              A performance team is a system. These are our constraints, our loop, and our
              edge: measure, decide, execute.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Build for stress, not the spec sheet.",
                "Keep it light, keep it strong.",
                "Simplify until it stops breaking.",
              ].map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green shadow-[0_0_12px_rgba(46,122,55,0.5)]" />
                  <div className="font-body text-sm text-highlight/65">{t}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Value cards grid */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <TiltCard
                key={v.title}
                className="group relative overflow-hidden"
                intensity={6}
              >
                <motion.div
                  initial={{ opacity: 0, rotateX: -15, y: 30 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                >
                  <div className="glass-panel relative overflow-hidden rounded-sm p-6 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(176,138,85,0.12)]">
                    {/* Top accent */}
                    <div className="absolute right-5 top-5 opacity-40 transition-opacity duration-300 group-hover:opacity-100">
                      <div className={`h-2 w-10 rounded-full ${v.accent} shadow-[0_0_16px_rgba(176,138,85,0.3)]`} />
                    </div>

                    {/* Icon */}
                    <div className="text-2xl">{v.icon}</div>

                    {/* Content */}
                    <div className="mt-4 flex items-center gap-3">
                      <h3 className="font-heading text-xl font-extrabold tracking-wide text-highlight">
                        {v.title}
                      </h3>
                      <div className="h-2 w-2 rounded-full bg-glow/50 shadow-[0_0_10px_rgba(176,138,85,0.4)]" />
                    </div>
                    <p className="mt-3 font-body text-sm leading-relaxed text-highlight/65">
                      {v.meta}
                    </p>

                    <div className="mt-6 h-px w-full bg-depth/30 transition-colors duration-300 group-hover:bg-glow/30" />

                    <div className="mt-4 font-mono text-[10px] tracking-[0.26em] text-green">
                      TUNED
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
