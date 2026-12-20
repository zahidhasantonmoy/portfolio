"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: Record<"en" | "bn", FaqItem[]> = {
  en: [
    {
      q: "What types of projects do you take on?",
      a: "I build full-stack web applications (Next.js, React, Node.js, PostgreSQL), custom AI agents & automation pipelines, data analytics / ML tools, and technical SEO + growth setups.",
    },
    {
      q: "Are you available for freelance, contract, or full-time roles?",
      a: "Yes — I'm based in Dhaka (UTC+6) and work remotely with founders, agencies, and teams worldwide on project-based builds, ongoing retainers, and full-time roles.",
    },
    {
      q: "How does your typical project timeline work?",
      a: "Most focused MVPs and landing/web builds take 2–4 weeks from discovery to launch. Smaller AI integrations, automation scripts, or analytics audits usually wrap up in 1–2 weeks.",
    },
    {
      q: "Can we communicate in English or Bengali?",
      a: "Both! I regularly work in English for international teams and in বাংলা for local founders and clients.",
    },
    {
      q: "What do you need from me to get started?",
      a: "Just a short brief covering your goal, rough timeline, and any references or existing stack. I'll follow up with a clear scope, milestones, and estimate.",
    },
  ],
  bn: [
    {
      q: "আপনি কী ধরনের প্রজেক্টে কাজ করেন?",
      a: "আমি ফুল-স্ট্যাক ওয়েব অ্যাপ (Next.js, React, Node.js, PostgreSQL), কাস্টম AI এজেন্ট ও অটোমেশন, ডেটা অ্যানালিটিক্স / ML টুলস এবং টেকনিক্যাল SEO ও গ্রোথ নিয়ে কাজ করি।",
    },
    {
      q: "ফ্রিল্যান্স, কনট্রাক্ট নাকি ফুল-টাইম — কোনটির জন্য অ্যাভেইলেবল?",
      a: "সবকটির জন্যই। আমি ঢাকা (UTC+6) থেকে বিশ্বব্যাপী রিমোটলি প্রজেক্ট-ভিত্তিক, রিটেইনার এবং ফুল-টাইম রোলে কাজ করতে প্রস্তুত।",
    },
    {
      q: "একটি প্রজেক্ট শেষ করতে সাধারণত কত সময় লাগে?",
      a: "একটি MVP বা পূর্ণাঙ্গ ওয়েব অ্যাপ সাধারণত ২–৪ সপ্তাহ সময় নেয়। ছোট AI ইন্টিগ্রেশন, অটোমেশন বা SEO অডিট সাধারণত ১–২ সপ্তাহেই শেষ হয়।",
    },
    {
      q: "বাংলায় যোগাযোগ ও কাজ করা যাবে কি?",
      a: "অবশ্যই! ইংরেজি ও বাংলা — উভয় ভাষাতেই সাবলীলভাবে যোগাযোগ ও ডকুমেন্টেশন করা যায়।",
    },
    {
      q: "শুরু করার জন্য কী তথ্য দিতে হবে?",
      a: "আপনার প্রজেক্টের লক্ষ্য, সম্ভাব্য সময়সীমা এবং বর্তমান টেক স্ট্যাক (যদি থাকে) জানিয়ে সংক্ষেপে একটি মেসেজ দিলেই হবে। আমি স্পষ্ট রোডম্যাপ ও এস্টিমেট সহ রিপ্লাই দেব।",
    },
  ],
};

export default function ServicesFaq({ lang }: { lang: "en" | "bn" }) {
  const isBn = lang === "bn";
  const items = FAQS[lang];
  const prefersReduced = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
      <div className="space-y-1.5 text-center mb-8 sm:mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
          {isBn ? "সাধারণ প্রশ্নোত্তর" : "Common Questions"}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {isBn ? "কাজ শুরুর আগে যা জানা দরকার" : "Frequently Asked Questions"}
        </h2>
      </div>

      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-[var(--bg-surface-soft)] transition-colors cursor-pointer"
              >
                <span className="font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {item.q}
                </span>
                <ChevronDownIcon
                  className={`w-4 h-4 text-[var(--accent-primary)] flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 sm:px-6 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
