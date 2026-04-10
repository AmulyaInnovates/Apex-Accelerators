"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";

/* heavy Three.js bundle — only load on the client */
const CarModel3D = dynamic(
  () => import("@/components/CarModel3D").then((m) => m.CarModel3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-sm border border-lane/10 bg-carbon/80">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-glow/30 border-t-glow" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-glow/70">
            INITIALIZING 3D ENGINE
          </span>
        </div>
      </div>
    ),
  }
);

export function CarShowcase() {
  return (
    <SectionShell
      id="car-model"
      kicker="3D MODEL"
      title="Engineering. Visualized."
      sectionNumber="02"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <CarModel3D />
      </motion.div>

      {/* spec bar beneath the viewer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {[
          { label: "FORMAT", value: "OBJ" },
          { label: "DETAIL", value: "HIGH-POLY" },
          { label: "ENGINE", value: "THREE.JS" },
          { label: "STATUS", value: "LIVE" },
        ].map((item) => (
          <div
            key={item.label}
            className="glass-panel rounded-sm px-4 py-3 text-center"
          >
            <div className="font-mono text-[9px] tracking-[0.3em] text-glow/60">
              {item.label}
            </div>
            <div className="mt-1 font-heading text-sm font-bold tracking-wider text-highlight">
              {item.value}
            </div>
          </div>
        ))}
      </motion.div>
    </SectionShell>
  );
}
