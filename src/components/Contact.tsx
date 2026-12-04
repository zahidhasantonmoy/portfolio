"use client";

import React, { useState } from "react";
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

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { playSwoosh, playSuccess } = useAudio();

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
    <section id="contact" className="py-20 sm:py-24 bg-[var(--bg-base)] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mb-12">
          <span className="ocean-pill mb-3">08 · Contact</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2">
            Let&apos;s architect your next product.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Have a full-stack web build, AI workflow, or engineering role in mind? Reach out directly or send a brief below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Channels — 5 Cols */}
          <div className="lg:col-span-5 space-y-4">
            <div className="ocean-card rounded-3xl p-6 sm:p-7 space-y-4">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
                Direct Channels
              </h3>

              <a
                href="mailto:zahidhasantonmoy.dev@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <span className="w-11 h-11 rounded-xl bg-[#CAF0F8] dark:bg-[#0077B6]/35 text-[#03045E] dark:text-[#90E0EF] flex items-center justify-center flex-shrink-0">
                  <FaEnvelope size={18} />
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
                <span className="w-11 h-11 rounded-xl bg-[#CAF0F8] dark:bg-[#0077B6]/35 text-[#0077B6] dark:text-[#00B4D8] flex items-center justify-center flex-shrink-0">
                  <FaPhone size={18} />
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
                <span className="w-11 h-11 rounded-xl bg-[#CAF0F8] dark:bg-[#0077B6]/35 text-[#0077B6] dark:text-[#90E0EF] flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt size={18} />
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
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-base)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <Icon size={14} />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Message Form — 7 Cols */}
          <div className="lg:col-span-7">
            <div className="ocean-card rounded-3xl p-6 sm:p-8 h-full">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-14 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#CAF0F8] dark:bg-[#0077B6]/35 text-[#0077B6] dark:text-[#00B4D8] flex items-center justify-center">
                    <FaCheck size={28} />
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
                    className="btn-ghost text-sm mt-2"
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
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full py-3.5 text-sm sm:text-base disabled:opacity-60"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <FaPaperPlane size={14} />
                  </button>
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
