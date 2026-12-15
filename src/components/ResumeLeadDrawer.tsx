"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaFileAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaBriefcase,
  FaBuilding,
  FaEnvelope,
  FaUser,
} from "react-icons/fa";

export default function ResumeLeadDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    purpose: "Full-Time Engineering Role",
    message: "",
  });

  useEffect(() => {
    const handleOpen = (e: CustomEvent<{ purpose?: string }>) => {
      if (e?.detail?.purpose) {
        setForm((prev) => ({ ...prev, purpose: e.detail.purpose || prev.purpose }));
      }
      setSubmitted(false);
      setErrorMessage("");
      setIsOpen(true);
    };

    const listener = (e: Event) => handleOpen(e as CustomEvent<{ purpose?: string }>);
    window.addEventListener("open-resume-drawer", listener);
    return () => window.removeEventListener("open-resume-drawer", listener);
  }, []);

  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setErrorMessage("Please provide your name and work email.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        message: `[REQUEST RESUME & QUICK HIRE LEAD]\n• Company / Organization: ${form.company.trim() || "Not specified"
          }\n• Inquiry Purpose: ${form.purpose}\n• Notes / Job Details: ${form.message.trim() || "Requested full official CV and credentials."
          }`,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit request");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#111827]/60 dark:bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-3xl shadow-editorial-lg overflow-hidden z-10 my-8"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#111827] via-[#0077B6] to-[#38BDF8]" />

            <div className="p-6 pb-4 flex items-start justify-between border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] flex items-center justify-center text-[var(--accent-primary)]">
                  <FaFileAlt className="text-base" />
                </div>
                <div>
                  <h3
                    id="resume-drawer-title"
                    className="font-display text-lg font-bold text-[var(--text-primary)]"
                  >
                    Request Resume &amp; CV
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    Direct access for recruiters, clients &amp; engineering leaders
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-xl hover:bg-[var(--bg-surface-hover)] transition"
                aria-label="Close resume drawer"
              >
                <FaTimes />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center mx-auto">
                    <FaCheckCircle className="text-2xl" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      Request Dispatched!
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
                      Thank you,{" "}
                      <span className="text-[var(--accent-primary)] font-semibold">
                        {form.name}
                      </span>
                      . Your CV request has been received and credentials will be shared with{" "}
                      <span className="text-[var(--accent-primary)] font-semibold">
                        {form.email}
                      </span>{" "}
                      shortly.
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href="https://wa.me/8801850077786"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2.5 px-4"
                    >
                      WhatsApp Quick Chat
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-ghost text-xs py-2.5 px-4"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800/60 rounded-xl text-rose-700 dark:text-rose-300 text-xs">
                      {errorMessage}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label
                      htmlFor="resume-name"
                      className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
                    >
                      <FaUser className="text-[var(--accent-primary)] text-[10px]" />
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="resume-name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="resume-email"
                        className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
                      >
                        <FaEnvelope className="text-[var(--accent-primary)] text-[10px]" />
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="resume-email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="resume-company"
                        className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
                      >
                        <FaBuilding className="text-[var(--accent-primary)] text-[10px]" />
                        Company / Organization
                      </label>
                      <input
                        id="resume-company"
                        name="company"
                        autoComplete="organization"
                        type="text"
                        placeholder="e.g. TechCorp / Agency"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="resume-purpose"
                      className="text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
                    >
                      <FaBriefcase className="text-[var(--accent-primary)] text-[10px]" />
                      Inquiry Purpose
                    </label>
                    <select
                      id="resume-purpose"
                      name="purpose"
                      value={form.purpose}
                      onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-xl text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)]"
                    >
                      <option value="Full-Time Engineering Role">
                        Full-Time Software Engineering Role
                      </option>
                      <option value="Contract / Freelance Project">
                        Contract / Freelance Project (MERN &amp; AI)
                      </option>
                      <option value="AI / Automation Consulting">
                        AI Agent &amp; LLM Automation Consulting
                      </option>
                      <option value="Executive / Recruiter Inquiries">
                        Recruiter Outreach / Talent Pool
                      </option>
                      <option value="Other Collaboration">Other Inquiries</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="resume-notes"
                      className="block text-xs font-semibold text-[var(--text-primary)]"
                    >
                      Role Details{" "}
                      <span className="text-[var(--text-muted)] font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="resume-notes"
                      name="notes"
                      rows={3}
                      placeholder="Mention tech stack, role requirements, or project details..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[var(--bg-base)] border border-[var(--border-strong)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--glow-primary)] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Your email is never shared publicly.
                    </span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary text-sm py-2.5 px-5 disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <FaPaperPlane className="text-xs" />
                          <span>Request Resume</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
