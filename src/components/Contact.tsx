"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ClockIcon } from "@heroicons/react/24/outline";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheck,
  FaGithub,
  FaLinkedin,
  FaMedium,
  FaDev,
  FaCoffee,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { useAudio } from "@/hooks/useAudio";

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [dhakaTime, setDhakaTime] = useState<string>("");
  const { playSwoosh, playSuccess } = useAudio();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setDhakaTime(formatted);
      } catch {
        setDhakaTime("UTC+6");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    setIsSubmitting(true);
    playSwoosh();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("user_name"),
          email: formData.get("user_email"),
          message: formData.get("message"),
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      playSuccess();
      toast.success("Message delivered! I will reply soon.");
      formElement.reset();
    } catch {
      toast.error("Failed to send message. Please email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[var(--bg-surface-soft)] border-t border-[var(--border)] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.48, ease: SILK_EASE }}
          className="relative max-w-3xl mb-12"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
          >
            07
          </span>
          <div className="relative z-10 inline-flex items-center gap-3 mb-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
              07 · Contact
            </span>
            <span className="h-[1px] w-12 bg-[var(--accent-primary)]" aria-hidden="true" />
          </div>
          <h2 className="relative z-10 font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)] mb-3">
            Have an idea? Let&apos;s build something{" "}
            <span className="font-serif italic font-normal text-[2.4rem] sm:text-[3.4rem] lg:text-[3.75rem] text-[var(--accent-primary)]">
              unforgettable.
            </span>
          </h2>
          <p className="relative z-10 text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
            Have a full-stack web build, AI workflow, or engineering role in mind? Reach out directly or send a brief below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels — 5 Cols */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-tint)] border border-[var(--border)] font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                  <ClockIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dhaka · {dhakaTime || "UTC+6"}</span>
                </span>
              </div>
              <p className="text-xs font-mono text-[var(--text-muted)] -mt-2 pb-1">
                Usually replies within 4 hours
              </p>

              <a
                href="mailto:zahidhasantonmoy.dev@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope size={17} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    zahidhasantonmoy.dev@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+8801850077786"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FaPhone size={17} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Phone / WhatsApp
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    +880 1850 077786
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)]">
                <span className="w-11 h-11 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt size={17} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Base
                  </p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Mirpur, Dhaka, Bangladesh (UTC+6)
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { href: "https://github.com/zahidhasantonmoy", label: "GitHub", icon: FaGithub },
                    { href: "https://www.linkedin.com/in/zahidhasantonmoy/", label: "LinkedIn", icon: FaLinkedin },
                    { href: "https://medium.com/@zahidhasantonmoy", label: "Medium", icon: FaMedium },
                    { href: "https://dev.to/zahidhasantonmoy", label: "Dev.to", icon: FaDev },
                    { href: "https://buymeacoffee.com/zahidhasantonmoy", label: "Coffee", icon: FaCoffee },
                  ].map(({ href, label, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium bg-[var(--bg-base)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <Icon size={13} />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message Form — 7 Cols */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-6 sm:p-8 h-full">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-14 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center">
                    <FaCheck size={26} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Message Sent!
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
                    Thanks for reaching out. I review every inquiry personally and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="btn-ghost text-sm mt-2 rounded-full cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={sendEmail} className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-1">
                    Send a Direct Message
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="user_name"
                        className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="user_name"
                        name="user_name"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="user_email"
                        className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="user_email"
                        name="user_email"
                        autoComplete="email"
                        required
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[var(--text-primary)] mb-1.5"
                    >
                      Project Brief or Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your timeline, goals, or engineering needs..."
                      className="w-full px-4 py-3 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    className="ocean-btn-sheen inline-flex items-center justify-center gap-2.5 w-full min-h-[48px] py-3.5 px-6 rounded-full bg-gradient-to-r from-[#111827] via-[#0B2C4A] to-[#0077B6] dark:from-[#0077B6] dark:via-[#0096C7] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] font-display font-bold text-sm sm:text-base shadow-[0_10px_28px_-8px_rgba(0,119,182,0.45)] disabled:opacity-60 cursor-pointer focus-ring"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <FaPaperPlane size={14} />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
