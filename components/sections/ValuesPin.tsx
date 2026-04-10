"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ValuesPin() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current || !pinRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top+=110",
        end: "bottom top+=210",
        pin: pinRef.current,
        pinSpacing: false,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={pinRef}
        className="pointer-events-none absolute -top-14 right-0 hidden w-[280px] rounded-sm border border-lane/30 bg-carbon/55 px-5 py-4 shadow-[0_0_0_1px_#B08A5544] lg:block"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="font-[family-name:var(--font-geist-mono)] text-[11px] tracking-[0.26em] text-glow">
            SCROLL LINKED
          </div>
          <div className="h-2 w-2 rounded-sm bg-green shadow-[0_0_18px_#2E7A37]" />
        </div>
        <div className="mt-3 h-px w-full bg-depth/60" />
        <div className="mt-3 font-[family-name:var(--font-geist-mono)] text-[11px] tracking-[0.22em] text-highlight/70">
          PINNED MODULE ACTIVE
        </div>
      </div>
    </div>
  );
}
