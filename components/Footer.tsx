"use client";

import { motion } from "framer-motion";

type Props = {
  phone: string;
  email: string;
};

export function Footer({ phone, email }: Props) {
  const digits = phone.replace(/\s+/g, "");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative px-4 py-10 sm:px-6 sm:py-16">
      {/* Top racing stripe */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-glow/30 to-transparent" />
      <div className="absolute inset-x-0 top-1 h-px bg-gradient-to-r from-transparent via-green/20 to-transparent" />

      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="font-heading text-xl font-bold tracking-wider text-highlight">
              APEX
            </div>
            <div className="font-heading text-sm font-normal tracking-wider text-glow">
              ACCELERATOR
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-[0.3em] text-green">
              NEED FOR SPEED
            </div>
            <p className="mt-4 font-body text-sm leading-relaxed text-highlight/50">
              Student racing team pushing the boundaries of speed, engineering, and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-glow">QUICK LINKS</div>
            <div className="mt-4 space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Team", href: "#team" },
                { label: "Projects", href: "#gallery" },
                { label: "Values", href: "#values" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block font-body text-sm text-highlight/50 transition-colors duration-300 hover:text-highlight"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-glow">CONTACT</div>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${email}`}
                className="block font-body text-sm text-highlight/50 transition-colors duration-300 hover:text-highlight"
              >
                {email}
              </a>
              <a
                href={`tel:${digits}`}
                className="block font-body text-sm text-highlight/50 transition-colors duration-300 hover:text-highlight"
              >
                {phone}
              </a>
            </div>
          </div>

          {/* Racing quote */}
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-glow">MOTTO</div>
            <p className="mt-4 font-body text-sm italic leading-relaxed text-highlight/50">
              &quot;Speed is not just about going fast — it&apos;s about engineering excellence, pushing limits, and never settling.&quot;
            </p>
            <div className="mt-3 font-mono text-[9px] tracking-[0.2em] text-glow/60">
              — APEX ACCELERATOR TEAM
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 h-px w-full bg-gradient-to-r from-transparent via-highlight/15 to-transparent" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="font-mono text-[8px] tracking-[0.18em] text-highlight/30 text-center sm:text-left sm:text-[10px] sm:tracking-[0.22em]">
            © {new Date().getFullYear()} APEX ACCELERATOR. BUILT FOR SPEED. BUILT TO ENDURE.
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-sm border border-lane/15 px-4 py-2 font-mono text-[9px] tracking-[0.2em] text-highlight/40 transition-all duration-300 hover:border-glow/30 hover:text-glow"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="rotate-180">
              <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            BACK TO TOP
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
