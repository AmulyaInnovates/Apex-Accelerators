"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
  sectionNumber?: string;
};

export function SectionShell({ id, kicker, title, children, sectionNumber }: Props) {
  return (
    <section id={id} className="relative px-4 py-16 sm:px-6 sm:py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-highlight/20 to-transparent" />

      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative"
        >
          {/* Section number watermark */}
          {sectionNumber && (
            <div className="section-number">{sectionNumber}</div>
          )}

          {/* Section header */}
          <div className="relative overflow-hidden">
            <div className="glass-panel flex flex-col gap-4 rounded-sm px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-6 sm:py-5">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="h-1 w-6 bg-glow" />
                  <div className="font-mono text-xs tracking-[0.3em] text-glow">
                    {kicker}
                  </div>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-2 text-balance font-heading text-xl font-extrabold tracking-wide text-highlight sm:mt-3 sm:text-2xl md:text-3xl lg:text-4xl"
                >
                  {title}
                </motion.h2>
              </div>

              {/* Telemetry mini chart */}
              <div className="hidden h-10 w-44 rounded-sm border border-lane/25 bg-carbon/55 px-2 py-1 md:block">
                <svg
                  className="h-full w-full"
                  viewBox="0 0 176 32"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 24C26 8 52 8 74 20C92 30 112 30 136 18C150 12 162 12 172 18"
                    fill="none"
                    stroke="#2E7A37"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 24C26 8 52 8 74 20C92 30 112 30 136 18C150 12 162 12 172 18"
                    fill="none"
                    stroke="#E1CFAD"
                    strokeWidth="1.8"
                    strokeDasharray="3 4"
                    className="track-lane"
                  />
                  <circle cx="74" cy="20" r="2.2" fill="#E1CFAD" className="track-apex" />
                  <circle cx="136" cy="18" r="2.2" fill="#E1CFAD" className="track-apex" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-10">{children}</div>
        </motion.div>
      </div>
    </section>
  );
}
