"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaWhatsapp, FaTwitter } from "react-icons/fa";
import toast from "react-hot-toast";
import { useAudio } from "@/hooks/useAudio";

const EMAIL = "zahidhasantonmoy.dev@gmail.com";

const INQUIRY_TOPICS = [
  {
    id: "Full-Stack App",
    label: "Full-Stack App",
    placeholder: "Tell me about the web or mobile product you want to build, your timeline, and key features...",
  },
  {
    id: "AI / ML Integration",
    label: "AI / ML Integration",
    placeholder: "Describe the AI agent workflow, predictive model, or data pipeline you need...",
  },
  {
    id: "Freelance / Contract",
    label: "Freelance / Contract",
    placeholder: "Share your project scope, target milestones, and how I can help your team ship faster...",
  },
  {
    id: "Full-Time Role",
    label: "Full-Time Role",
    placeholder: "Share details about the engineering role, tech stack, team, and next steps...",
  },
  {
    id: "General Inquiry",
    label: "Just Saying Hi",
    placeholder: "Write your message here — happy to connect or collaborate...",
  },
] as const;

const COLLAB_MODES = [
  {
    num: "01",
    title: "Full-Stack Product Builds",
    desc: "Next.js, MERN, Supabase, PostgreSQL & cross-platform Flutter apps.",
  },
  {
    num: "02",
    title: "AI Agents & Data Systems",
    desc: "Autonomous workflows, Python ML models & analytics dashboards.",
  },
  {
    num: "03",
    title: "Remote Engineering Roles",
    desc: "Full-time or contract collaboration with async-first communication.",
  },
];

const Contact = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0].id);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const { playClick, playSwoosh, playSuccess } = useAudio();

  const currentTopicMeta =
    INQUIRY_TOPICS.find((t) => t.id === selectedTopic) || INQUIRY_TOPICS[0];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      playClick();
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    playSwoosh();

    const formattedMessage = `[Topic: ${selectedTopic}]\n${cleanMessage}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: formattedMessage,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to send message");
      }

      setIsSuccess(true);
      playSuccess();
      toast.success("Message sent!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 border-t border-[var(--border)] relative overflow-x-clip"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[560px] h-[280px] rounded-full blur-[150px] opacity-10"
        style={{
          background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ═════════════════════════════════════════════════════════════════
            TOP MASTHEAD
           ═════════════════════════════════════════════════════════════════ */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="section-eyebrow">07 / Inquiry Studio</span>
              <span className="h-px w-12 bg-[var(--border-strong)]" />
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-wider border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for Projects &amp; Roles</span>
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
              Let&apos;s architect &amp; ship{" "}
              <span className="gradient-text">something remarkable.</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="btn-ghost px-4 py-2.5 text-xs self-start lg:self-auto"
          >
            <span>View Service Packages</span>
            <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* ═════════════════════════════════════════════════════════════════
            SPLIT STUDIO (5-Col Direct Channels · 7-Col Brief Composer)
           ═════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT 5 COLUMNS — Direct Contact Card & Engagement Modes */}
          <div className="lg:col-span-5 space-y-6">
            {/* Founder Identity + Direct Contact Card */}
            <div
              className="rounded-3xl border border-[var(--border-strong)] p-6 sm:p-7 shadow-card space-y-6"
              style={{ background: "var(--bg-surface)" }}
            >
              {/* Mini Identity Strip */}
              <div className="flex items-center gap-3.5 pb-5 border-b border-[var(--border)]">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
                  <img
                    src="/images/portrait-cafe.jpg"
                    alt="Zahid Hasan Tonmoy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                    Zahid Hasan Tonmoy
                  </h3>
                  <p className="font-mono text-[11px] text-[var(--text-secondary)] truncate">
                    Full-Stack &amp; AI Engineer
                  </p>
                </div>
                <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] flex-shrink-0">
                  <FiClock className="w-3 h-3 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>&lt; 24h</span>
                </span>
              </div>

              {/* Direct Contact Rows */}
              <div className="divide-y divide-[var(--border)]">
                <div className="py-3.5 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <FiMail className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-xs sm:text-sm font-mono text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate transition-colors"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors flex-shrink-0"
                    style={{ background: "var(--bg-base)" }}
                  >
                    {copied ? (
                      <FiCheck className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    ) : (
                      <FiCopy className="w-3.5 h-3.5" />
                    )}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <FiPhone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <a
                      href="tel:+8801850077786"
                      className="text-xs sm:text-sm font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      +880 1850 077786
                    </a>
                  </div>
                  <a
                    href="https://wa.me/8801850077786"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono border border-[var(--border)] text-[var(--text-secondary)] hover:text-emerald-500 hover:border-emerald-500/40 transition-colors flex-shrink-0"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="py-3.5 last:pb-0 flex items-center gap-3">
                  <span
                    className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)] flex-shrink-0"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <FiMapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Dhaka, Bangladesh (GMT+6) &middot; Remote Worldwide
                  </span>
                </div>
              </div>

              {/* Quick Social Strip */}
              <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                  Connect
                </span>
                <div className="flex items-center gap-2">
                  {[
                    {
                      href: "https://github.com/zahidhasantonmoy",
                      label: "GitHub",
                      icon: FaGithub,
                    },
                    {
                      href: "https://www.linkedin.com/in/zahidhasantonmoy/",
                      label: "LinkedIn",
                      icon: FaLinkedin,
                    },
                    {
                      href: "https://x.com/zahidhasan_bd",
                      label: "X / Twitter",
                      icon: FaTwitter,
                    },
                  ].map(({ href, label, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-8 h-8 rounded-lg border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      style={{ background: "var(--bg-base)" }}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Collaboration Modes Card */}
            <div
              className="rounded-3xl border border-[var(--border)] p-6 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold block mb-4">
                How We Can Work Together
              </span>
              <div className="divide-y divide-[var(--border)]">
                {COLLAB_MODES.map((mode) => (
                  <div key={mode.num} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <span className="font-mono text-[11px] font-bold text-[var(--accent-primary)] pt-0.5">
                      {mode.num}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {mode.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                        {mode.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLUMNS — Interactive Project Brief Composer */}
          <div className="lg:col-span-7">
            <div
              className="rounded-3xl border border-[var(--border-strong)] p-6 sm:p-8 lg:p-9 shadow-card"
              style={{ background: "var(--bg-surface)" }}
            >
              {!isSuccess ? (
                <form onSubmit={sendEmail} className="space-y-6">
                  {/* Inquiry Scope Selector Pills */}
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mb-3">
                      01 · What are we building?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((topic) => {
                        const isSelected = selectedTopic === topic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => {
                              setSelectedTopic(topic.id);
                              playClick();
                            }}
                            className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all focus-ring border cursor-pointer ${
                              isSelected
                                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                                : "bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="user_name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="user_name"
                        name="user_name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="input-field"
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="user_email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="user_email"
                        name="user_email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="input-field"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  {/* Message Brief */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        Project Brief or Message
                      </label>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        {message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder={currentTopicMeta.placeholder}
                    />
                  </div>

                  {/* Submit Bar */}
                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full py-3.5 text-sm"
                    >
                      <FiSend className="w-4 h-4" aria-hidden="true" />
                      <span>{isSubmitting ? "Sending Brief..." : "Send Project Brief"}</span>
                      <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                      Delivered directly to my inbox &amp; Telegram alert &middot; Typical reply within 24 hours.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="py-12 px-4 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)] inline-flex items-center justify-center border border-[var(--accent-primary)]/30">
                    <FiCheck className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    Brief received
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. I&apos;ve received your note and will get back to you promptly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      playClick();
                    }}
                    className="btn-ghost text-xs px-5 py-2.5 mt-2"
                  >
                    Send another note
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
