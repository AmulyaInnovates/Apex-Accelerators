"use client";

import { useEffect, useMemo, useState } from "react";

type Telemetry = {
  speed: number;
  rpm: number;
  temp: number;
  status: "OPTIMAL" | "CALIBRATING" | "BOOST";
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function TelemetryTicker() {
  const [t, setT] = useState<Telemetry>({
    speed: 124,
    rpm: 8200,
    temp: 68,
    status: "OPTIMAL",
  });

  useEffect(() => {
    const id = setInterval(() => {
      setT((prev) => {
        const nextSpeed = clamp(prev.speed + (Math.random() > 0.5 ? 1 : -1) * 2, 92, 168);
        const nextRpm = clamp(prev.rpm + (Math.random() > 0.55 ? 1 : -1) * 120, 6400, 9800);
        const nextTemp = clamp(prev.temp + (Math.random() > 0.6 ? 1 : -1) * 1, 54, 84);
        const status =
          nextRpm > 9200 ? "BOOST" : nextTemp > 78 ? "CALIBRATING" : "OPTIMAL";

        return { speed: nextSpeed, rpm: nextRpm, temp: nextTemp, status };
      });
    }, 900);
    return () => clearInterval(id);
  }, []);

  const line = useMemo(() => {
    return `SPEED: ${t.speed} km/h  |  RPM: ${t.rpm}  |  TEMP: ${t.temp}°C  |  STATUS: ${t.status}`;
  }, [t.rpm, t.speed, t.status, t.temp]);

  const glow =
    t.status === "BOOST"
      ? "shadow-[0_0_20px_-8px_#B08A55]"
      : t.status === "CALIBRATING"
        ? "shadow-[0_0_20px_-8px_#1D3F17]"
        : "shadow-[0_0_20px_-8px_#2D551E]";

  return (
    <div className="relative mt-3 overflow-hidden rounded-sm border border-depth/60 bg-carbon/60">
      <div className="absolute inset-y-0 left-0 w-10 bg-carbon/80" />
      <div className="absolute inset-y-0 right-0 w-10 bg-carbon/80" />

      <div className={`relative flex w-[200%] ${glow}`}>
        <div className="telemetry-track flex w-1/2 items-center gap-8 px-4 py-3">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.22em] text-highlight/85">
            {line}
          </span>
          <span className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.22em] text-glow/85">
            {line}
          </span>
        </div>
        <div className="telemetry-track flex w-1/2 items-center gap-8 px-4 py-3">
          <span className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.22em] text-highlight/85">
            {line}
          </span>
          <span className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.22em] text-glow/85">
            {line}
          </span>
        </div>
      </div>
    </div>
  );
}
