"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { SectionShell } from "@/components/sections/SectionShell";

type StoredMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
};

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [showAdmin, setShowAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState === "sending") return;

    const name = nameRef.current?.value?.trim();
    const email = emailRef.current?.value?.trim();
    const message = messageRef.current?.value?.trim();

    if (!name || !email || !message) return;

    setFormState("sending");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setFormState("success");
        if (nameRef.current) nameRef.current.value = "";
        if (emailRef.current) emailRef.current.value = "";
        if (messageRef.current) messageRef.current.value = "";
        setTimeout(() => setFormState("idle"), 4000);
      } else {
        setFormState("error");
        setTimeout(() => setFormState("idle"), 3000);
      }
    } catch {
      setFormState("error");
      setTimeout(() => setFormState("idle"), 3000);
    }
  };

  const handleAdminLogin = async () => {
    setAdminError("");
    setLoadingMessages(true);

    try {
      const res = await fetch(`/api/messages?password=${encodeURIComponent(adminPassword)}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
        setAdminAuthed(true);
      } else {
        setAdminError("ACCESS DENIED — INVALID CREDENTIALS");
      }
    } catch {
      setAdminError("CONNECTION FAILED");
    } finally {
      setLoadingMessages(false);
    }
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    setAdminAuthed(false);
    setAdminPassword("");
    setAdminError("");
    setMessages([]);
  };

  return (
    <SectionShell id="contact" kicker="CONTACT" title="Start a conversation." sectionNumber="07">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left — Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center"
        >
          <h3 className="font-heading text-2xl font-black tracking-wide text-highlight sm:text-3xl md:text-4xl">
            Ready to <span className="gradient-text-gold">collaborate</span>?
          </h3>
          <p className="mt-3 font-body text-base leading-relaxed text-highlight/60 sm:mt-4 sm:text-lg">
            Whether you&apos;re a potential sponsor, partner, or fellow racing enthusiast —
            we&apos;d love to hear from you.
          </p>

          <div className="mt-8 space-y-4">
            {[
              {
                label: "EMAIL",
                value: "apex.accelerator7@gmail.com",
                href: "mailto:apex.accelerator7@gmail.com",
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7L12 13L2 7" />
                  </svg>
                ),
              },
              {
                label: "PHONE",
                value: "+91 88008 92673",
                href: "tel:+918800892673",
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5.8 3.6H8.9L10.4 7.5L8.7 9.3C9.6 11.2 10.9 12.6 12.9 13.6L14.6 11.8L18.5 13.3V16.4C18.5 17 18 17.5 17.4 17.5C10.8 17.3 5 11.5 4.7 4.9C4.7 4.3 5.2 3.8 5.8 3.6Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-center gap-4 rounded-sm border border-lane/15 bg-carbon/40 p-4 transition-all duration-300 hover:border-glow/30 hover:bg-glow/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-glow/20 text-glow transition-colors duration-300 group-hover:border-glow/40 group-hover:bg-glow/10">
                  {item.icon}
                </div>
                <div>
                  <div className="font-mono text-[9px] tracking-[0.3em] text-highlight/40">
                    {item.label}
                  </div>
                  <div className="mt-1 font-body text-sm font-semibold text-highlight">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="glass-panel relative overflow-hidden rounded-sm p-5 sm:p-8">
            <div className="font-mono text-[10px] tracking-[0.3em] text-glow">
              SEND A MESSAGE
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              {/* Name */}
              <div className="group relative">
                <input
                  ref={nameRef}
                  type="text"
                  id="contact-name"
                  placeholder=" "
                  required
                  className="peer w-full rounded-sm border border-lane/15 bg-carbon/40 px-4 pb-2 pt-5 font-body text-sm text-highlight outline-none transition-colors duration-300 placeholder-transparent focus:border-glow/40"
                />
                <label
                  htmlFor="contact-name"
                  className="absolute left-4 top-2 font-mono text-[9px] tracking-[0.2em] text-highlight/40 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[9px] peer-focus:text-glow"
                >
                  YOUR NAME
                </label>
              </div>

              {/* Email */}
              <div className="group relative">
                <input
                  ref={emailRef}
                  type="email"
                  id="contact-email"
                  placeholder=" "
                  required
                  className="peer w-full rounded-sm border border-lane/15 bg-carbon/40 px-4 pb-2 pt-5 font-body text-sm text-highlight outline-none transition-colors duration-300 placeholder-transparent focus:border-glow/40"
                />
                <label
                  htmlFor="contact-email"
                  className="absolute left-4 top-2 font-mono text-[9px] tracking-[0.2em] text-highlight/40 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[9px] peer-focus:text-glow"
                >
                  YOUR EMAIL
                </label>
              </div>

              {/* Message */}
              <div className="group relative">
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  placeholder=" "
                  rows={4}
                  required
                  className="peer w-full resize-none rounded-sm border border-lane/15 bg-carbon/40 px-4 pb-2 pt-5 font-body text-sm text-highlight outline-none transition-colors duration-300 placeholder-transparent focus:border-glow/40"
                />
                <label
                  htmlFor="contact-message"
                  className="absolute left-4 top-2 font-mono text-[9px] tracking-[0.2em] text-highlight/40 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-2 peer-focus:text-[9px] peer-focus:text-glow"
                >
                  MESSAGE
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={formState === "sending"}
                className="group relative w-full overflow-hidden rounded-sm border border-glow/40 bg-glow/10 py-3 font-heading text-sm font-bold tracking-[0.2em] text-highlight transition-all duration-300 hover:bg-glow/20 hover:shadow-[0_0_30px_rgba(176,138,85,0.2)] disabled:opacity-60"
              >
                <span className="relative z-10">
                  {formState === "idle" && "SEND MESSAGE"}
                  {formState === "sending" && (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.4 31.4" strokeLinecap="round" />
                      </svg>
                      TRANSMITTING...
                    </span>
                  )}
                  {formState === "success" && "✓ MESSAGE SENT SUCCESSFULLY"}
                  {formState === "error" && "✗ FAILED — TRY AGAIN"}
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-glow/15 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </button>
            </form>

            {/* Success feedback glow */}
            <AnimatePresence>
              {formState === "success" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 rounded-sm border-2 border-green/40 pointer-events-none"
                >
                  <div className="absolute inset-0 bg-green/5" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Admin button — tiny and subtle */}
            <button
              onClick={() => setShowAdmin(true)}
              className="absolute bottom-2 right-3 font-mono text-[7px] tracking-[0.2em] text-highlight/15 transition-colors duration-300 hover:text-highlight/40"
              title="Admin Panel"
            >
              ●
            </button>
          </div>
        </motion.div>
      </div>

      {/* Admin Modal */}
      <AnimatePresence>
        {showAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-carbon/80 backdrop-blur-sm p-3 sm:p-4"
            onClick={(e) => { if (e.target === e.currentTarget) closeAdmin(); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="glass-panel-strong w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-sm sm:max-h-[80vh]"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between border-b border-lane/15 px-4 py-3 sm:px-6 sm:py-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-glow animate-pulse" />
                  <span className="font-mono text-[10px] tracking-[0.3em] text-glow">
                    {adminAuthed ? "MESSAGE CONSOLE" : "AUTHENTICATION REQUIRED"}
                  </span>
                </div>
                <button
                  onClick={closeAdmin}
                  className="font-mono text-xs text-highlight/40 transition-colors hover:text-highlight"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 overflow-y-auto max-h-[calc(85vh-56px)] sm:p-6 sm:max-h-[calc(80vh-64px)]">
                {!adminAuthed ? (
                  /* Password form */
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 rounded-sm border border-lane/15 bg-carbon/40 px-4 py-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-glow shrink-0">
                        <rect x="3" y="11" width="18" height="11" rx="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                      </svg>
                      <input
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") handleAdminLogin(); }}
                        placeholder="Enter admin password..."
                        className="flex-1 bg-transparent font-mono text-sm text-highlight outline-none placeholder:text-highlight/30"
                        autoFocus
                      />
                    </div>

                    {adminError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-sm border border-ember/30 bg-ember/10 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-ember"
                      >
                        {adminError}
                      </motion.div>
                    )}

                    <button
                      onClick={handleAdminLogin}
                      disabled={loadingMessages || !adminPassword}
                      className="w-full rounded-sm border border-glow/40 bg-glow/10 py-3 font-heading text-sm font-bold tracking-[0.2em] text-highlight transition-all duration-300 hover:bg-glow/20 disabled:opacity-40"
                    >
                      {loadingMessages ? "AUTHENTICATING..." : "ACCESS MESSAGES"}
                    </button>
                  </div>
                ) : (
                  /* Messages list */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] tracking-[0.3em] text-highlight/40">
                        {messages.length} MESSAGE{messages.length !== 1 ? "S" : ""} RECEIVED
                      </span>
                      <span className="font-mono text-[9px] tracking-[0.3em] text-green">
                        ● LIVE
                      </span>
                    </div>

                    {messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-highlight/20 mb-4">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="M22 7L12 13L2 7" />
                        </svg>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-highlight/30">
                          NO MESSAGES YET
                        </span>
                      </div>
                    ) : (
                      messages.slice().reverse().map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="rounded-sm border border-lane/15 bg-carbon/40 p-4 transition-all duration-300 hover:border-glow/20"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 flex-wrap">
                                <span className="font-heading text-sm font-bold text-highlight">
                                  {msg.name}
                                </span>
                                <span className="font-mono text-[9px] text-glow">
                                  {msg.email}
                                </span>
                              </div>
                              <p className="mt-2 font-body text-sm leading-relaxed text-highlight/70">
                                {msg.message}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-[8px] tracking-[0.15em] text-highlight/30">
                              {new Date(msg.timestamp).toLocaleDateString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
