"use client";

import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";
import { TiltCard } from "@/components/TiltCard";

const projects = [
  {
    title: "Aerodynamic Package",
    category: "AERO",
    description: "CFD-optimized body kit with active downforce management and drag reduction system.",
    color: "from-green/20 to-depth/5",
  },
  {
    title: "Monocoque Chassis",
    category: "CHASSIS",
    description: "Carbon fiber composite monocoque for maximum rigidity at minimum weight.",
    color: "from-glow/20 to-accent/5",
  },
  {
    title: "Powertrain System",
    category: "POWER",
    description: "High-efficiency electric powertrain with regenerative braking and torque vectoring.",
    color: "from-ember/15 to-glow/5",
  },
  {
    title: "Suspension Geometry",
    category: "DYNAMICS",
    description: "Double wishbone with pushrod actuated dampers for precise corner handling.",
    color: "from-steel/20 to-depth/5",
  },
  {
    title: "Telemetry Dashboard",
    category: "DATA",
    description: "Real-time data acquisition system monitoring 200+ channels at 1kHz sampling rate.",
    color: "from-green/15 to-glow/5",
  },
  {
    title: "Driver Interface",
    category: "ERGO",
    description: "Custom steering wheel with integrated controls, shift paddles, and OLED display.",
    color: "from-glow/15 to-green/5",
  },
];

export function Gallery() {
  return (
    <SectionShell id="gallery" kicker="PROJECTS" title="What we build. How we race." sectionNumber="03">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <TiltCard
            key={project.title}
            className="group"
            intensity={5}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className="relative overflow-hidden rounded-sm"
            >
              {/* Card background with gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />
              <div className="glass-panel relative rounded-sm p-6 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(176,138,85,0.12)]">
                {/* Top accent bar */}
                <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-glow/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Category badge */}
                <div className="flex items-center justify-between">
                  <div className="rounded-sm border border-glow/20 bg-glow/5 px-3 py-1 font-mono text-[9px] tracking-[0.3em] text-glow transition-colors duration-300 group-hover:border-glow/40 group-hover:bg-glow/10">
                    {project.category}
                  </div>
                  <div className="h-2 w-2 rounded-full bg-depth/60 transition-colors duration-300 group-hover:bg-glow group-hover:shadow-[0_0_12px_rgba(176,138,85,0.5)]" />
                </div>

                {/* Content */}
                <h3 className="mt-5 font-heading text-lg font-extrabold tracking-wide text-highlight">
                  {project.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-highlight/60">
                  {project.description}
                </p>

                {/* Bottom separator */}
                <div className="mt-6 h-px w-full bg-depth/30 transition-colors duration-300 group-hover:bg-glow/30" />

                {/* Status */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="font-mono text-[10px] tracking-[0.26em] text-green">
                    IN DEVELOPMENT
                  </div>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-highlight/30 transition-colors duration-300 group-hover:text-glow">
                    <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </TiltCard>
        ))}
      </div>
    </SectionShell>
  );
}
