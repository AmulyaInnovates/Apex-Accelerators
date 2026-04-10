"use client";

import { useEffect, useRef } from "react";

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let scrollSpeed = 0;
    let lastScroll = window.scrollY;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onScroll = () => {
      scrollSpeed = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      life: number;
      maxLife: number;
      color: string;
      isTrail: boolean;
      trailHistory: { x: number; y: number }[];
    };

    const colors = ["#B08A55", "#D4A843", "#E6D9BC", "#CBBE9A", "#2D551E"];
    const trailColors = ["#D4A843", "#B08A55", "#C75B39"];
    const particles: Particle[] = [];
    const isMobile = canvas.width < 640;
    // Reduced maximum particles for better performance on weaker machines
    const MAX = isMobile ? 18 : 40;
    const trailChance = isMobile ? 0.08 : 0.15;

    const spawn = () => {
      if (particles.length >= MAX) return;

      // trailChance % chance of spawning a speed-trail particle
      const isTrail = Math.random() < trailChance;

      particles.push({
        x: Math.random() * canvas.width,
        y: isTrail ? Math.random() * canvas.height : canvas.height + 10,
        vx: isTrail ? (1.5 + Math.random() * 2.5) : (Math.random() - 0.5) * 0.6,
        vy: isTrail ? (Math.random() - 0.5) * 0.3 : -(0.3 + Math.random() * 0.8),
        size: isTrail ? 1.5 + Math.random() * 1.5 : 1 + Math.random() * 2.5,
        alpha: 0,
        life: 0,
        maxLife: isTrail ? 60 + Math.random() * 80 : 200 + Math.random() * 300,
        color: isTrail
          ? trailColors[Math.floor(Math.random() * trailColors.length)]
          : colors[Math.floor(Math.random() * colors.length)],
        isTrail,
        trailHistory: [],
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      scrollSpeed *= 0.92;

      for (let i = 0; i < 2; i++) spawn();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Store trail history for speed-trail particles
        if (p.isTrail) {
          p.trailHistory.push({ x: p.x, y: p.y });
          if (p.trailHistory.length > 12) p.trailHistory.shift();
        }

        p.x += p.vx;
        p.y += p.vy - scrollSpeed * 0.04;

        const progress = p.life / p.maxLife;
        if (progress < 0.1) {
          p.alpha = progress / 0.1;
        } else if (progress > 0.7) {
          p.alpha = (1 - progress) / 0.3;
        } else {
          p.alpha = 1;
        }

        if (p.life >= p.maxLife || p.y < -20 || p.x > canvas.width + 50 || p.x < -50) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();

        if (p.isTrail && p.trailHistory.length > 2) {
          // Draw speed streak trail
          for (let t = 0; t < p.trailHistory.length - 1; t++) {
            const trailAlpha = (t / p.trailHistory.length) * p.alpha * 0.3;
            const trailSize = p.size * (t / p.trailHistory.length);
            ctx.globalAlpha = trailAlpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.trailHistory[t].x, p.trailHistory[t].y, trailSize, 0, Math.PI * 2);
            ctx.fill();
          }

          // Draw the main speed-trail dot with elongated glow
          ctx.globalAlpha = p.alpha * 0.7;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = p.size * 8;
          ctx.shadowColor = p.color;

          // Elongated shape for speed feel
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size * 2, p.size * 0.8, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Normal particle
          ctx.globalAlpha = p.alpha * 0.6;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = p.size * 4;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}
