"use client";

import React, { useState } from "react";
import { FiSend, FiCheck, FiArrowRight } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAudio } from "@/hooks/useAudio";
import type { Lang } from "./servicesData";

interface FormLabels {
  formName: string;
  formEmail: string;
  formMsg: string;
  formBtn: string;
  formSent: string;
  formErr: string;
}

const SERVICE_SCOPES = {
  en: ["Full-Stack MVP", "AI Agent", "API & Automation", "Consulting"],
  bn: ["ফুল-স্ট্যাক MVP", "এআই এজেন্ট", "API ও অটোমেশন", "কনসালটিং"],
};

export default function MiniContactForm({
  lang,
  tx,
}: {
  lang: Lang;
  tx: FormLabels;
}) {
  const scopes = SERVICE_SCOPES[lang];
  const [selectedScope, setSelectedScope] = useState<string>(scopes[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { playClick, playSwoosh, playSuccess } = useAudio();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanEmail || !cleanMsg) return;

    setLoading(true);
    playSwoosh();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: `[Service: ${selectedScope}]\n${cleanMsg}`,
        }),
      });
      if (!res.ok) throw new Error("failed");
      setSent(true);
      playSuccess();
      toast.success(tx.formSent);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error(tx.formErr);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] border border-[var(--accent-primary)]/30 flex items-center justify-center text-[var(--accent-primary)]">
          <FiCheck className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-bold text-[var(--text-primary)]">
          {tx.formSent}
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            playClick();
          }}
          className="btn-ghost px-4 py-2 text-xs"
        >
          {lang === "bn" ? "আরেকটি বার্তা পাঠান" : "Send another inquiry"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Scope Pills */}
      <div>
        <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
          {lang === "bn" ? "সার্ভিস নির্বাচন করুন" : "Select Service Scope"}
        </span>
        <div className="flex flex-wrap gap-2">
          {scopes.map((scope) => {
            const active = selectedScope === scope;
            return (
              <button
                key={scope}
                type="button"
                onClick={() => {
                  setSelectedScope(scope);
                  playClick();
                }}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-all focus-ring cursor-pointer ${
                  active
                    ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent font-bold shadow-sm"
                    : "bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="services-name"
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
          >
            {tx.formName}
          </label>
          <input
            id="services-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === "bn" ? "আপনার নাম" : "Jane Doe"}
            className="input-field"
          />
        </div>
        <div>
          <label
            htmlFor="services-email"
            className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
          >
            {tx.formEmail}
          </label>
          <input
            id="services-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="services-message"
          className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
        >
          {tx.formMsg}
        </label>
        <textarea
          id="services-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={tx.formMsg}
          className="input-field resize-none"
        />
      </div>

      <button
        type="submit"
        id="services-mini-form-submit"
        disabled={loading}
        className="w-full btn-primary py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <FiSend className="w-4 h-4" aria-hidden="true" />
        <span>{loading ? "..." : tx.formBtn}</span>
        <FiArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </form>
  );
}
