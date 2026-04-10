"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function TechnicalBackdrop() {
  const { scrollYProgress } = useScroll();
  const ySlow = useTransform(scrollYProgress, [0, 1], ["0px", "64px"]);
  const yFast = useTransform(scrollYProgress, [0, 1], ["0px", "120px"]);
  const yVideo = useTransform(scrollYProgress, [0, 1], ["0px", "92px"]);
  const scaleVideo = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const rotate = useTransform(scrollYProgress, [0, 1], ["0deg", "1deg"]);
  const rotateVideo = useTransform(scrollYProgress, [0, 1], ["0deg", "-1.4deg"]);

  // Full racing circuit path — a closed-loop track
  const circuitPath =
    "M300 200 C300 200 500 120 700 160 C900 200 1000 340 1050 480 C1100 620 1000 740 850 780 C700 820 550 780 450 700 C350 620 280 520 250 420 C220 320 240 240 300 200 Z";

  // Pit lane path
  const pitLanePath =
    "M550 780 C550 820 600 850 700 850 C800 850 880 820 880 780";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-0 tech-backdrop" style={{ y: ySlow }} />
      <motion.video
        className="absolute inset-0 h-full w-full object-cover opacity-[0.32] saturate-[1.05] contrast-[1.18] brightness-[0.95]"
        style={{ y: yVideo, scale: scaleVideo, rotate: rotateVideo }}
        src="/media/cars.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-carbon/45" />
      <motion.div className="absolute inset-0 tech-grid opacity-[0.22]" style={{ y: yFast, rotate }} />

      {/* ═══ Main Racing Circuit ═══ */}
      <div className="absolute inset-0 opacity-[0.72]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1600 1000"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Checkered flag pattern */}
            <pattern id="finishGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#CBBE9A" />
              <rect x="10" y="10" width="10" height="10" fill="#CBBE9A" />
              <rect x="10" width="10" height="10" fill="#0A0B0A" />
              <rect y="10" width="10" height="10" fill="#0A0B0A" />
            </pattern>

            {/* Glow filter for racing cars */}
            <filter id="carGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Larger glow for lead car */}
            <filter id="leadGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Speed trail gradient */}
            <linearGradient id="speedTrail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B08A55" stopOpacity="0" />
              <stop offset="100%" stopColor="#B08A55" stopOpacity="0.6" />
            </linearGradient>

            <linearGradient id="speedTrail2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4A843" stopOpacity="0" />
              <stop offset="100%" stopColor="#D4A843" stopOpacity="0.4" />
            </linearGradient>

            {/* Tire mark gradient */}
            <linearGradient id="tireMark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1a1a1a" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* ── Track surface: Curb / rumble strip (outer) ── */}
          <path
            d={circuitPath}
            fill="none"
            stroke="#B08A55"
            strokeOpacity="0.9"
            strokeWidth="232"
            strokeLinejoin="round"
            className="curb-red"
          />

          {/* Curb checkerboard pattern */}
          <path
            d={circuitPath}
            fill="none"
            stroke="#CBBE9A"
            strokeOpacity="0.95"
            strokeWidth="232"
            strokeLinejoin="round"
            strokeDasharray="18 18"
          />

          {/* ── Track asphalt ── */}
          <path
            d={circuitPath}
            fill="none"
            stroke="#0A0B0A"
            strokeWidth="180"
            strokeLinejoin="round"
          />

          {/* ── Center lane line (dashed) ── */}
          <path
            d={circuitPath}
            fill="none"
            stroke="#E6D9BC"
            strokeOpacity="0.9"
            strokeWidth="8"
            strokeLinejoin="round"
            className="track-lane"
          />

          {/* ── Racing line (ideal path) ── */}
          <path
            d={circuitPath}
            fill="none"
            stroke="#E6D9BC"
            strokeOpacity="0.95"
            strokeWidth="6"
            strokeLinejoin="round"
            strokeDasharray="6 24"
            className="track-pulse"
          />

          {/* ── Pit lane ── */}
          <path
            d={pitLanePath}
            fill="none"
            stroke="#0A0B0A"
            strokeWidth="40"
            strokeLinecap="round"
          />
          <path
            d={pitLanePath}
            fill="none"
            stroke="#CBBE9A"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 8"
            className="track-lane-fast"
          />
          {/* Pit lane entry/exit markers */}
          <circle cx="550" cy="780" r="5" fill="#D4A843" opacity="0.6" />
          <circle cx="880" cy="780" r="5" fill="#D4A843" opacity="0.6" />

          {/* ── Grass / run-off areas ── */}
          <path
            d="M0 588C260 500 448 534 602 602C742 664 898 676 1088 610C1284 542 1430 534 1600 598"
            fill="none"
            stroke="#1D3F17"
            strokeWidth="120"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M40 290C170 252 290 260 396 304"
            fill="none"
            stroke="#2D551E"
            strokeWidth="38"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M1410 218C1490 202 1546 220 1600 262"
            fill="none"
            stroke="#2D551E"
            strokeWidth="34"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
          <path
            d="M1090 846C1176 818 1260 822 1336 870"
            fill="none"
            stroke="#2D551E"
            strokeWidth="42"
            strokeLinecap="round"
            strokeOpacity="0.84"
          />
          <path
            d="M300 864C388 834 474 840 540 902"
            fill="none"
            stroke="#2D551E"
            strokeWidth="42"
            strokeLinecap="round"
            strokeOpacity="0.84"
          />

          {/* ── Tire marks at corners ── */}
          <path
            d="M680 155 Q720 160 740 170"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="3"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
          <path
            d="M1040 470 Q1060 490 1055 510"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="4"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
          <path
            d="M460 690 Q470 710 490 720"
            fill="none"
            stroke="#1a1a1a"
            strokeWidth="3"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />

          {/* ── Finish line ── */}
          <rect
            x="280"
            y="185"
            width="34"
            height="94"
            fill="url(#finishGrid)"
            transform="rotate(-20 280 185)"
            opacity="0.9"
            className="finish-flag-pulse"
          />

          {/* ═══ Animated Racing Cars ═══ */}

          {/* Car 1 — Lead car (gold, largest) */}
          <circle r="7" fill="#D4A843" filter="url(#leadGlow)" opacity="0.9">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
            />
          </circle>

          {/* Car 1 — speed trail */}
          <circle r="4" fill="#B08A55" opacity="0.4">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-0.15s"
            />
          </circle>
          <circle r="2.5" fill="#B08A55" opacity="0.2">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-0.3s"
            />
          </circle>

          {/* Car 2 — Chasing car (green) */}
          <circle r="5" fill="#5B913B" filter="url(#carGlow)" opacity="0.8">
            <animateMotion
              dur="9.5s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-3s"
            />
          </circle>
          {/* Car 2 — trail */}
          <circle r="3" fill="#2D551E" opacity="0.3">
            <animateMotion
              dur="9.5s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-3.15s"
            />
          </circle>

          {/* Car 3 — Third car (silver/highlight) */}
          <circle r="4.5" fill="#E6D9BC" filter="url(#carGlow)" opacity="0.65">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-6s"
            />
          </circle>
          {/* Car 3 — trail */}
          <circle r="2.5" fill="#CBBE9A" opacity="0.25">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-6.15s"
            />
          </circle>

          {/* Car 4 — Back of pack (ember/red) */}
          <circle r="4" fill="#C75B39" filter="url(#carGlow)" opacity="0.55">
            <animateMotion
              dur="12s"
              repeatCount="indefinite"
              path={circuitPath}
              rotate="auto"
              begin="-1.5s"
            />
          </circle>

          {/* ── Corner apex markers ── */}
          <circle cx="700" cy="160" r="6" fill="none" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" className="track-apex" />
          <circle cx="1050" cy="480" r="6" fill="none" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" className="track-apex" />
          <circle cx="850" cy="780" r="6" fill="none" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" className="track-apex" />
          <circle cx="250" cy="420" r="6" fill="none" stroke="#D4A843" strokeWidth="1.5" opacity="0.5" className="track-apex" />

          {/* Corner numbers */}
          <text x="710" y="145" fill="#B08A55" fillOpacity="0.4" fontSize="14" fontFamily="monospace">T1</text>
          <text x="1070" y="475" fill="#B08A55" fillOpacity="0.4" fontSize="14" fontFamily="monospace">T2</text>
          <text x="860" y="810" fill="#B08A55" fillOpacity="0.4" fontSize="14" fontFamily="monospace">T3</text>
          <text x="225" y="445" fill="#B08A55" fillOpacity="0.4" fontSize="14" fontFamily="monospace">T4</text>

          {/* DRS Zone indicator */}
          <line x1="460" y1="120" x2="600" y2="135" stroke="#5B913B" strokeWidth="3" strokeOpacity="0.6" strokeDasharray="4 4" />
          <text x="500" y="112" fill="#5B913B" fillOpacity="0.5" fontSize="10" fontFamily="monospace">DRS</text>
        </svg>
      </div>

      {/* ═══ Secondary ambient track lines ═══ */}
      <div className="absolute inset-0 opacity-[0.38]">
        <svg
          className="h-full w-full"
          viewBox="0 0 1600 1000"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M84 162C212 116 356 120 488 182C618 242 770 244 918 196C1122 130 1282 134 1510 244"
            fill="none"
            stroke="#E6D9BC"
            strokeOpacity="0.24"
            strokeWidth="3"
            className="track-lane-fast"
          />
          <path
            d="M90 840C210 792 324 784 448 818C588 856 740 850 912 788C1066 732 1218 720 1518 822"
            fill="none"
            stroke="#E6D9BC"
            strokeOpacity="0.24"
            strokeWidth="3"
            className="track-lane"
          />
          <path
            d="M182 336C250 284 340 276 420 326C498 372 590 380 678 340"
            fill="none"
            stroke="#B08A55"
            strokeOpacity="0.4"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M990 672C1082 602 1194 598 1292 650C1370 692 1450 700 1528 674"
            fill="none"
            stroke="#B08A55"
            strokeOpacity="0.35"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Ambient apex dots */}
          <circle cx="448" cy="818" r="8" fill="#E6D9BC" className="track-apex" />
          <circle cx="678" cy="340" r="8" fill="#E6D9BC" className="track-apex" />
          <circle cx="990" cy="672" r="8" fill="#E6D9BC" className="track-apex" />
          <circle cx="1292" cy="650" r="8" fill="#E6D9BC" className="track-apex" />
        </svg>
      </div>

      <div className="absolute inset-0 bg-carbon opacity-[0.22]" />
    </div>
  );
}
