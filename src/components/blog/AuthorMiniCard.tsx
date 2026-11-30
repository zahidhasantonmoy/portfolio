"use client";

import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaMedium, FaDev } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

interface AuthorMiniCardProps {
  lang?: "en" | "bn";
}

export default function AuthorMiniCard({ lang = "en" }: AuthorMiniCardProps) {
  const isBn = lang === "bn";

  return (
    <div
      className="p-5 rounded-2xl border border-[var(--border)] shadow-card"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="flex items-center gap-3.5 mb-3.5">
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[var(--border-strong)]">
            <img
              src="/images/portrait-cafe.jpg"
              alt="Zahid Hasan Tonmoy"
              className="w-full h-full object-cover"
            />
          </div>
          <span
            className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]"
            title="Available for projects"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="font-display font-bold text-sm text-[var(--text-primary)] truncate">
            {isBn ? "জাহিদ হাসান তন্ময়" : "Zahid Hasan Tonmoy"}
          </h4>
          <p className="font-mono text-[11px] font-semibold text-[var(--accent-primary)] truncate">
            {isBn ? "MERN ও এআই এজেন্ট ডেভেলপার" : "MERN & AI Agent Developer"}
          </p>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--text-secondary)] mb-4">
        {isBn
          ? "ওয়েব ডেভেলপমেন্ট, ফুল-স্ট্যাক আর্কিটেকচার এবং এআই নিয়ে নিয়মিত টেক আর্টিকেল লিখছি।"
          : "Full-stack engineer building resilient web applications and autonomous AI agent systems."}
      </p>

      {/* Social Icons */}
      <div className="flex items-center gap-2 mb-4">
        {[
          { href: "https://github.com/zahidhasantonmoy", label: "GitHub Profile", Icon: FaGithub },
          {
            href: "https://www.linkedin.com/in/zahidhasantonmoy/",
            label: "LinkedIn Profile",
            Icon: FaLinkedin,
          },
          { href: "https://medium.com/@zahidhasantonmoy", label: "Medium Profile", Icon: FaMedium },
          { href: "https://dev.to/zahidhasantonmoy", label: "DEV.to Profile", Icon: FaDev },
        ].map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
            style={{ background: "var(--bg-base)" }}
          >
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>

      {/* CTA Button */}
      <Link href="/#contact" className="btn-primary w-full py-2.5 text-xs">
        <span>{isBn ? "যোগাযোগ করুন / প্রজেক্ট" : "Let's Connect / Hire"}</span>
        <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
