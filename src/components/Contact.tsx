"use client";

import React, { useState } from "react";
import {
  EnvelopeIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaMedium,
  FaDev,
} from "react-icons/fa";
import toast from "react-hot-toast";
import CopyEmailLink from "./CopyEmailLink";

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/zahidhasantonmoy", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zahidhasantonmoy/", icon: FaLinkedin },
  { name: "X / Twitter", href: "https://x.com/zahidhasan_bd", icon: FaTwitter },
  { name: "Medium", href: "https://medium.com/@zahidhasantonmoy", icon: FaMedium },
  { name: "Dev.to", href: "https://dev.to/zahidhasantonmoy", icon: FaDev },
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    setIsSubmitting(true);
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
      className="py-16 sm:py-24 bg-[var(--bg-surface-soft)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Let&apos;s build something{" "}
                <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                  together.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed pt-1">
                Have a web build, AI workflow, analytics project, or engineering role in mind? Send a message or reach out directly.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)]">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <EnvelopeIcon className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] whitespace-nowrap">
                      zahidhasantonmoy.dev@gmail.com
                    </p>
                  </div>
                </div>
                <CopyEmailLink
                  label="Copy"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] hover:border-[var(--accent-primary)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer flex-shrink-0 w-fit ml-8 sm:ml-0"
                />
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border)]">
                <MapPinIcon className="w-5 h-5 text-[var(--accent-primary)] flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Dhaka, Bangladesh (UTC+6 · Remote worldwide)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="w-9 h-9 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] inline-flex items-center justify-center transition-colors focus-ring"
                  >
                    <Icon size={14} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Minimal 3-Field Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-6 sm:p-8">
              {isSuccess ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
                    <CheckCircleIcon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Message sent
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto">
                    Thanks for reaching out. I typically respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="btn-ghost rounded-full text-sm px-5 py-2 mt-2 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="user_name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="user_email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me briefly about your project or role..."
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] transition resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary rounded-full text-sm px-6 py-3 w-full sm:w-auto disabled:opacity-60 cursor-pointer"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <PaperAirplaneIcon className="w-4 h-4" aria-hidden="true" />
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
