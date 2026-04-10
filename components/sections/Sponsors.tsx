"use client";

import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";

const sponsors = [
  "APEX LABS",
  "TURBO DYNAMICS",
  "PRECISION AERO",
  "CARBON WORKS",
  "VECTOR RACING",
  "DELTA FORGE",
  "RAPID PROTO",
  "NANO COMPOSITES",
];

export function Sponsors() {
  return (
    <SectionShell id="sponsors" kicker="PARTNERS" title="Backed by the best." sectionNumber="06">
      <div className="space-y-10">
        {/* Infinite marquee */}
        <div className="relative overflow-hidden py-6">
          <div className="absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-carbon to-transparent" />
          <div className="absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-carbon to-transparent" />

          <div className="flex w-[200%] animate-marquee">
            {[...sponsors, ...sponsors].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="mx-4 flex shrink-0 items-center gap-4 sm:mx-6"
              >
                <div className="flex h-12 items-center rounded-sm border border-lane/15 bg-carbon/40 px-5 font-heading text-xs font-bold tracking-[0.15em] text-highlight/50 transition-colors duration-300 hover:border-glow/30 hover:text-highlight/80 sm:h-16 sm:px-8 sm:text-sm sm:tracking-[0.2em]">
                  {name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl"
        >
          <div className="group relative overflow-hidden rounded-sm">
            {/* Animated glow border */}
            <div className="absolute -inset-[1px] rounded-sm bg-gradient-to-r from-glow/30 via-green/30 to-glow/30 opacity-60 blur-[1px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="glass-panel relative rounded-sm p-8 text-center">
              <div className="font-mono text-[10px] tracking-[0.3em] text-glow">
                PARTNERSHIP OPPORTUNITIES
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold tracking-wide text-highlight">
                Become a Sponsor
              </h3>
              <p className="mx-auto mt-3 max-w-md font-body text-sm leading-relaxed text-highlight/60">
                Join us in pushing the boundaries of student motorsport engineering. Your support fuels innovation.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 rounded-sm border border-glow/40 bg-glow/10 px-8 py-3 font-heading text-sm font-bold tracking-[0.2em] text-highlight transition-all duration-300 hover:bg-glow/20 hover:shadow-[0_0_30px_rgba(176,138,85,0.2)]"
              >
                GET IN TOUCH
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-glow">
                  <path d="M4 8H12M12 8L8 4M12 8L8 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
