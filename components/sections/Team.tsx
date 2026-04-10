"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";

type Member = {
  name: string;
  role: string;
  quote: string;
};

const members: Member[] = [
  { name: "Aadvik Gupta", role: "Team Manager", quote: "Strategy wins races." },
  { name: "Aarav Singh", role: "Design Engineer", quote: "Every curve has purpose." },
  { name: "Chaitnay Chopra", role: "Sponsorship Manager", quote: "Partners fuel our speed." },
  { name: "Daarius Goel", role: "Resource Manager", quote: "Optimize everything." },
  { name: "Bhavyah Sharma", role: "Manufacturing Engineer", quote: "Precision is non-negotiable." },
  { name: "Drishvik Singh", role: "Graphic Designer", quote: "Design tells our story." },
];

export function Team() {
  return (
    <SectionShell id="team" kicker="TEAM" title="Built by specialists. Driven by pace." sectionNumber="04">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.2, 0.8, 0.2, 1],
            }}
            className="perspective-1000 group"
          >
            <div className="preserve-3d relative h-[240px] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] sm:h-[260px]">
              {/* Front face */}
              <div className="backface-hidden absolute inset-0 glass-panel overflow-hidden rounded-sm">
                <div className="relative h-full p-6">
                  <div className="flex items-center gap-4">
                    {/* Avatar with glow ring */}
                    <div className="relative h-16 w-16 shrink-0">
                      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-glow/40 to-green/40 opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-100" />
                      <div className="relative h-full w-full rounded-full border border-lane/25 bg-carbon shadow-[0_0_0_1px_rgba(176,138,85,0.2)]">
                        <div className="absolute inset-1 rounded-full border border-glow/30 animate-pulse-ring" />
                        <div className="absolute inset-2 overflow-hidden rounded-full bg-depth/50">
                          <Image
                            src="/assets/logo.png"
                            alt={`${m.name} avatar`}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="truncate font-heading text-lg font-bold tracking-wide text-highlight">
                        {m.name}
                      </div>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.22em] text-glow">
                        {m.role.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-depth/60 via-glow/20 to-depth/60" />

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="relative h-2 w-2 rounded-full bg-green">
                        <span className="absolute inset-0 animate-ping rounded-full bg-green/50" />
                      </span>
                      <div className="font-mono text-[10px] tracking-[0.26em] text-green">
                        ACTIVE
                      </div>
                    </div>
                    <div className="font-mono text-[9px] tracking-[0.2em] text-highlight/30">
                      <span className="hidden sm:inline">HOVER TO FLIP →</span>
                      <span className="sm:hidden">TAP TO FLIP →</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Back face */}
              <div className="backface-hidden absolute inset-0 glass-panel overflow-hidden rounded-sm [transform:rotateY(180deg)]">
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <div className="font-mono text-[10px] tracking-[0.3em] text-glow">
                    — {m.role.toUpperCase()} —
                  </div>
                  <div className="mt-4 font-heading text-xl font-bold tracking-wide text-highlight">
                    {m.name}
                  </div>
                  <div className="mt-4 h-px w-16 bg-glow/30" />
                  <p className="mt-4 font-body text-base italic text-highlight/70">
                    &ldquo;{m.quote}&rdquo;
                  </p>
                  <div className="mt-6 rounded-sm border border-glow/20 px-4 py-1.5 font-mono text-[9px] tracking-[0.2em] text-glow">
                    APEX ACCELERATOR
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
