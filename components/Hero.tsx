"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { TelemetryTicker } from "@/components/TelemetryTicker";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-20 sm:px-6">
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(230,217,188,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(230,217,188,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Corner racing marks */}
      <div className="absolute left-6 top-20 h-20 w-px bg-gradient-to-b from-glow/60 to-transparent" />
      <div className="absolute left-6 top-20 h-px w-20 bg-gradient-to-r from-glow/60 to-transparent" />
      <div className="absolute bottom-20 right-6 h-20 w-px bg-gradient-to-t from-glow/60 to-transparent" />
      <div className="absolute bottom-20 right-6 h-px w-20 bg-gradient-to-l from-glow/60 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Logo with 3D floating animation */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="perspective-1000 relative"
          >
            {/* Outer glow rings */}
            <div className="absolute -inset-16 rounded-full bg-glow/5 blur-3xl" />
            <div className="absolute -inset-10 rounded-full border border-glow/15 animate-pulse-ring" />
            <div className="absolute -inset-6 rounded-full border border-glow/30" />
            <div className="absolute -inset-4 rounded-full bg-carbon/90 shadow-[0_0_60px_rgba(176,138,85,0.3)]" />

            <Image
              src="/assets/logo.png"
              alt="APEX ACCELERATOR logo"
              width={160}
              height={160}
              priority
              className="relative mx-auto h-24 w-24 rounded-full drop-shadow-[0_0_40px_rgba(176,138,85,0.5)] sm:h-40 sm:w-40"
            />
          </motion.div>
        </motion.div>

        {/* Main heading with staggered 3D entry */}
        <div className="mt-12 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 80, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="perspective-1500"
          >
            <h1 className="font-heading text-[clamp(2.5rem,7vw,6rem)] font-black tracking-[0.08em] leading-none">
              <span className="gradient-text-gold">APEX</span>
            </h1>
          </motion.div>
        </div>
        <div className="overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 80, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="perspective-1500"
          >
            <h1 className="font-heading text-[clamp(1.8rem,5vw,4.5rem)] font-black tracking-[0.12em] text-highlight leading-none">
              ACCELERATOR
            </h1>
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-4 font-mono text-[10px] tracking-[0.3em] text-lane/80 sm:mt-6 sm:text-sm sm:tracking-[0.4em]"
        >
          NEED FOR SPEED
        </motion.p>

        {/* Decorative racing line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-8 h-px w-full max-w-md bg-gradient-to-r from-transparent via-glow/60 to-transparent"
        />

        {/* Telemetry HUD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-6 w-full max-w-3xl sm:mt-8"
        >
          <motion.div
            className="glass-panel rounded-sm px-4 py-3 shadow-[0_0_30px_rgba(176,138,85,0.1)]"
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
          >
            <div className="flex items-center justify-between gap-4 text-left">
              <div className="flex items-center gap-3">
                <span className="relative h-2.5 w-2.5 rounded-full bg-green">
                  <span className="absolute inset-0 animate-ping rounded-full bg-green/70" />
                </span>
                <span className="font-mono text-xs tracking-[0.24em] text-highlight/90">
                  SYSTEMS ONLINE
                </span>
              </div>
              <span className="font-mono text-xs tracking-[0.24em] text-glow">
                LIVE TELEMETRY
              </span>
            </div>
            <div className="mt-3 h-px w-full bg-highlight/20" />
            <TelemetryTicker />
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
        >
          <a
            href="#about"
            className="group relative overflow-hidden rounded-sm border border-glow/50 bg-glow/10 px-6 py-2.5 font-heading text-xs font-bold tracking-[0.2em] text-highlight transition-all duration-300 hover:bg-glow/20 hover:shadow-[0_0_30px_rgba(176,138,85,0.3)] sm:px-8 sm:py-3 sm:text-sm"
          >
            <span className="relative z-10">EXPLORE</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-glow/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
          </a>
          <a
            href="#contact"
            className="rounded-sm border border-highlight/20 px-6 py-2.5 font-heading text-xs font-bold tracking-[0.2em] text-highlight/70 transition-all duration-300 hover:border-highlight/40 hover:text-highlight sm:px-8 sm:py-3 sm:text-sm"
          >
            CONTACT US
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.3em] text-highlight/40">
              SCROLL
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-glow/60">
                <path d="M4 7L10 13L16 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
