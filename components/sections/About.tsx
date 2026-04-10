"use client";

import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";

const card =
  "glass-panel rounded-sm shadow-[0_0_0_1px_rgba(176,138,85,0.15)] transition-all duration-300 will-change-transform hover:shadow-[0_0_30px_rgba(176,138,85,0.1)]";

export function About() {
  return (
    <SectionShell id="about" kicker="ABOUT" title="Engineered mindset. Relentless execution." sectionNumber="01">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Main story card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className={`${card} md:col-span-7`}
        >
          <div className="relative overflow-hidden p-6">
            <div className="racing-stripe absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-6 bg-green" />
                  <div className="font-mono text-xs tracking-[0.24em] text-green">SYSTEMS</div>
                </div>
                <div className="hidden font-mono text-xs tracking-[0.24em] text-highlight/50 sm:block">
                  BUILD → TEST → ITERATE
                </div>
              </div>
              <p className="mt-5 text-pretty font-body text-lg leading-relaxed text-highlight/85">
                Apex Accelerator is a student racing team built around disciplined engineering,
                measurable performance, and rapid iteration. Every component is validated, every
                gram is justified, and every lap is a data point.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { k: "FOCUS", v: "Racing performance" },
                  { k: "METHOD", v: "Technical precision" },
                  { k: "EDGE", v: "Iterate faster" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-sm border border-depth/40 bg-carbon/40 px-4 py-3 transition-colors duration-300 hover:border-glow/30"
                  >
                    <div className="font-mono text-[10px] tracking-[0.26em] text-glow">
                      {x.k}
                    </div>
                    <div className="mt-2 font-body text-sm font-semibold text-highlight">
                      {x.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Design language card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className={`${card} md:col-span-5`}
        >
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="relative h-3 w-3 rounded-full bg-glow">
                <div className="absolute inset-0 animate-ping rounded-full bg-glow/50" />
              </div>
              <div className="font-mono text-xs tracking-[0.24em] text-highlight/80">
                DESIGN LANGUAGE
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[
                { label: "Innovation", detail: "Push constraints; validate reality." },
                { label: "Precision", detail: "Tolerances, repeatability, control." },
                { label: "Speed", detail: "Time-to-solution beats theory." },
              ].map((item) => (
                <div
                  key={item.label}
                  className="group rounded-sm border border-depth/40 bg-carbon/40 p-4 transition-all duration-300 hover:border-glow/30"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="font-body text-base font-bold text-highlight">
                      {item.label}
                    </div>
                    <div className="h-px flex-1 bg-depth/40 transition-colors duration-300 group-hover:bg-glow/30" />
                    <div className="font-mono text-[10px] tracking-[0.24em] text-green">
                      VERIFIED
                    </div>
                  </div>
                  <div className="mt-2 font-body text-sm leading-relaxed text-highlight/70">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Engineering mindset card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className={`${card} md:col-span-4`}
        >
          <div className="p-6">
            <div className="font-mono text-xs tracking-[0.24em] text-glow">
              ENGINEERING MINDSET
            </div>
            <div className="mt-5 space-y-4">
              {[
                { a: "Telemetry-first decisions", b: "Data over guesswork." },
                { a: "Manufacturing discipline", b: "Consistency at speed." },
                { a: "Racing-grade execution", b: "Fast, clean, repeatable." },
              ].map((x) => (
                <div key={x.a} className="flex gap-3">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green shadow-[0_0_12px_rgba(46,122,55,0.5)]" />
                  <div>
                    <div className="font-body text-sm font-semibold text-highlight">{x.a}</div>
                    <div className="mt-1 font-body text-sm text-highlight/60">{x.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Performance card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className={`${card} md:col-span-8`}
        >
          <div className="relative overflow-hidden p-6">
            {/* Animated circuit line */}
            <svg className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.08]" viewBox="0 0 300 200" preserveAspectRatio="none">
              <path
                d="M20 180C60 120 100 80 160 100C220 120 260 60 280 20"
                fill="none"
                stroke="#B08A55"
                strokeWidth="3"
                strokeDasharray="1000"
                className="animate-draw-line"
                style={{ strokeDashoffset: 0 }}
              />
            </svg>

            <div className="relative">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-6 bg-green" />
                  <div className="font-mono text-xs tracking-[0.24em] text-green">PERFORMANCE</div>
                </div>
                <div className="font-mono text-xs tracking-[0.24em] text-glow">LAP-READY</div>
              </div>
              <p className="mt-5 text-pretty font-body text-lg leading-relaxed text-highlight/85">
                Built to look sharp and run sharper: aggressive aero, clean packaging, and a
                mindset that treats every subsystem like it&apos;s on the starting grid.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["AERO", "CHASSIS", "POWERTRAIN", "ERGONOMICS"].map((label, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="group rounded-sm border border-depth/40 bg-carbon/40 px-4 py-3 text-center transition-all duration-300 hover:border-glow/40 hover:bg-glow/5"
                  >
                    <div className="font-mono text-[10px] tracking-[0.26em] text-highlight/70 transition-colors duration-300 group-hover:text-highlight">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
