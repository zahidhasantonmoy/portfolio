"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiFileText,
  FiSend,
  FiCheckCircle,
  FiBriefcase,
  FiUser,
  FiMail,
  FiLock,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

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
    const handleOpen = (e: any) => {
      if (e?.detail?.purpose) {
        setForm((prev) => ({ ...prev, purpose: e.detail.purpose }));
      }
      setSubmitted(false);
      setErrorMessage("");
      setIsOpen(true);
    };

    window.addEventListener("open-resume-drawer", handleOpen);
    return () => window.removeEventListener("open-resume-drawer", handleOpen);
  }, []);

  const handleClose = () => setIsOpen(false);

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
        message: `[REQUEST RESUME & QUICK HIRE LEAD]\n• Company / Organization: ${form.company.trim() || "Not specified"}\n• Inquiry Purpose: ${form.purpose}\n• Notes / Job Details: ${form.message.trim() || "Requested full official CV and credentials."}`,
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
    } catch (err: any) {
      setErrorMessage(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg rounded-3xl border border-[var(--border-strong)] shadow-2xl overflow-hidden z-10 my-8"
            style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
          >
            {/* Top Signal Emerald Hairline Accent */}
            <div
              className="h-1 w-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
              }}
            />

            {/* Header */}
            <div
              className="p-6 pb-4 flex items-start justify-between border-b border-[var(--border)]"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
                  <FiFileText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Request Resume &amp; CV
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    Direct access for recruiters, clients &amp; engineering leaders
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface)] transition-colors"
                aria-label="Close"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)] mx-auto">
                    <FiCheckCircle className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      Request Dispatched
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] max-w-sm mx-auto leading-relaxed">
                      Thank you,{" "}
                      <span className="text-[var(--accent-primary)] font-semibold">
                        {form.name}
                      </span>
                      . Zahid has been notified and his full CV will be shared with{" "}
                      <span className="font-mono text-xs text-[var(--text-primary)]">
                        {form.email}
                      </span>{" "}
                      shortly.
                    </p>
                  </div>
                  <div className="pt-3 flex flex-col sm:flex-row gap-2.5 justify-center">
                    <a
                      href="https://wa.me/8801850077786"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-4 py-2.5 text-xs"
                    >
                      <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Quick Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-ghost px-4 py-2.5 text-xs"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-500 text-xs font-medium">
                      {errorMessage}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      <FiUser className="w-3 h-3" aria-hidden="true" />
                      <span>Your Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <FiMail className="w-3 h-3" aria-hidden="true" />
                        <span>Work Email *</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <FiBriefcase className="w-3 h-3" aria-hidden="true" />
                        <span>Company</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. TechCorp"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Inquiry Purpose
                    </label>
                    <select
                      value={form.purpose}
                      onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                      className="input-field"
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
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Brief Note (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mention tech stack, role requirements, or project details..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-field resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <FiLock className="w-3 h-3" aria-hidden="true" />
                      <span>Never shared publicly</span>
                    </span>
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary px-5 py-2.5 text-xs disabled:opacity-50"
                    >
                      <FiSend className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{loading ? "Sending..." : "Request Resume"}</span>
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
