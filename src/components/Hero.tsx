import React from "react";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import CopyEmailLink from "./CopyEmailLink";

interface HeroProps {
  name: string;
  title?: string;
}

const ROLE_PILLS = [
  "Full-Stack Dev",
  "AI Agents",
  "Data Analytics",
  "Digital Growth",
] as const;

const Hero = ({ name }: HeroProps) => {
  const parts = name.trim().split(" ");
  const lastName = parts.length > 1 ? parts.pop() : "";
  const firstNames = parts.join(" ");

  return (
    <section
      id="home"
      className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 bg-[var(--bg-base)] border-b border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Instant-Clarity Identity Stack */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-xs font-mono text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
              <span>Available · Dhaka &amp; Remote</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)]">
                {firstNames}{" "}
                {lastName && (
                  <span className="font-serif italic font-normal text-[2.65rem] sm:text-[3.35rem] lg:text-[3.9rem] text-[var(--accent-primary)]">
                    {lastName}
                  </span>
                )}
              </h1>

              <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl">
                I build web apps, automate with AI, analyze data &amp; grow products.
              </p>
            </div>

            {/* 4 Pillars — All Visible Upfront */}
            <div className="flex flex-wrap items-center gap-2">
              {ROLE_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)]"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* 2 Simple CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="btn-primary rounded-full text-sm sm:text-[15px] px-6 py-3"
              >
                <span>View Work</span>
                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="btn-ghost rounded-full text-sm sm:text-[15px] px-6 py-3"
              >
                Contact Me
              </a>
            </div>

            {/* Direct Links */}
            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-[var(--text-secondary)]">
              <a
                href="https://github.com/zahidhasantonmoy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/zahidhasantonmoy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors focus-ring rounded-md"
              >
                <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <CopyEmailLink />
            </div>
          </div>

          {/* RIGHT: Crisp Static Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px] sm:max-w-[340px] lg:max-w-[360px] aspect-[4/4.5] rounded-2xl overflow-hidden bg-[var(--bg-surface-soft)] border border-[var(--border-strong)] shadow-sm">
              <img
                src="/images/optimized/portrait-suit.webp"
                alt="Zahid Hasan Tonmoy portrait"
                width={640}
                height={720}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
