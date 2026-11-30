import React from "react";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiGlobe,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  servicesBilingual,
  processBilingual,
  techStack,
  labels,
  FULL_SAME_AS,
  type Lang,
} from "./servicesData";
import MiniContactForm from "./MiniContactForm";

interface ServicesViewProps {
  lang: Lang;
}

export default function ServicesView({ lang }: ServicesViewProps) {
  const tx = labels[lang];
  const isBn = lang === "bn";
  const currentUrl = isBn
    ? "https://zahidhasantonmoy.vercel.app/bn/services"
    : "https://zahidhasantonmoy.vercel.app/services";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${currentUrl}#service`,
    name: isBn
      ? "জাহিদ হাসান তন্ময় — ফুল-স্ট্যাক ও এআই ডেভেলপমেন্ট সার্ভিসেস"
      : "Zahid Hasan Tonmoy — Full Stack & AI Development Services",
    url: currentUrl,
    inLanguage: isBn ? "bn" : "en",
    description: isBn
      ? "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন, এআই এজেন্ট, এপিআই ইন্টিগ্রেশন এবং টেকনিক্যাল কনসালটিং। ঢাকা থেকে বিশ্বব্যাপী ফ্রিল্যান্স, কনট্রাক্ট ও রিমোট কাজের জন্য প্রস্তুত।"
      : "Full-stack web development, AI agent development, API integration, and technical consulting. Available for freelance, contract, and remote work worldwide.",
    email: "zahidhasantonmoy.dev@gmail.com",
    provider: {
      "@type": "Person",
      "@id": "https://zahidhasantonmoy.vercel.app/#person",
      name: isBn ? "জাহিদ হাসান তন্ময়" : "Zahid Hasan Tonmoy",
      url: "https://zahidhasantonmoy.vercel.app",
      jobTitle: isBn
        ? "ফুল-স্ট্যাক ওয়েব ও এআই এজেন্ট ডেভেলপার"
        : "MERN Full Stack Developer & AI Agent Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressRegion: "Dhaka Division",
        addressCountry: "BD",
      },
      sameAs: FULL_SAME_AS,
    },
    areaServed: "Worldwide",
    availableLanguage: ["English", "Bengali"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isBn ? "ডেভেলপমেন্ট সার্ভিসেস" : "Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isBn ? "ফুল-স্ট্যাক ওয়েব MVP ডেভেলপমেন্ট" : "Full-Stack Web MVP Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isBn ? "এআই এজেন্ট ডেভেলপমেন্ট" : "AI Agent Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isBn ? "API ও অটোমেশন ডেভেলপমেন্ট" : "API & Automation Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isBn ? "টেকনিক্যাল কনসালটিং" : "Technical Consulting",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <main
        className="min-h-screen relative overflow-x-clip"
        style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
      >
        {/* ═════════════════════════════════════════════════════════════════
            00 — ARCHITECTURAL SERVICES MASTHEAD
           ═════════════════════════════════════════════════════════════════ */}
        <section className="relative pt-28 sm:pt-32 pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/4 w-[560px] h-[300px] rounded-full blur-[150px] opacity-12"
            style={{
              background: "radial-gradient(circle, var(--accent-primary), transparent 70%)",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 8 Columns — Core Value Prop */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="section-eyebrow">
                    {isBn ? "ইঞ্জিনিয়ারিং সার্ভিসেস" : "Engineering Services"}
                  </span>
                  <span className="h-px w-10 bg-[var(--border-strong)]" />
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] font-semibold border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{tx.badge}</span>
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.06]">
                  {tx.h1a} <span className="gradient-text">{tx.h1b}</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                  {tx.heroDesc}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#contact-form"
                    id="hire-me-primary-cta"
                    className="btn-primary px-6 py-3.5 text-sm"
                  >
                    <FiMail className="w-4 h-4" aria-hidden="true" />
                    <span>{tx.ctaPrimary}</span>
                    <FiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <Link
                    href="/#projects"
                    id="view-projects-btn"
                    className="btn-ghost px-5 py-3.5 text-sm"
                  >
                    <span>{tx.ctaProjects}</span>
                    <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href={tx.switchHref}
                    id="lang-switch-btn"
                    className="btn-ghost px-4 py-3.5 text-xs font-mono"
                    title={isBn ? "Switch to English" : "বাংলা সংস্করণে যান"}
                  >
                    <FiGlobe className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{tx.switchLang}</span>
                  </Link>
                </div>
              </div>

              {/* Right 4 Columns — Compact Delivery & Tech Dossier */}
              <div className="lg:col-span-4">
                <div
                  className="rounded-3xl border border-[var(--border-strong)] p-6 shadow-card space-y-5"
                  style={{ background: "var(--bg-surface)" }}
                >
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                      {isBn ? "প্রোডাকশন স্ট্যাক" : "Production Stack"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-primary)] font-semibold">
                      <FiClock className="w-3 h-3" aria-hidden="true" />
                      <span>&lt; 24h Reply</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {techStack.map(({ icon: Icon, label }) => (
                      <span
                        key={label}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs border border-[var(--border)] text-[var(--text-primary)]"
                        style={{ background: "var(--bg-base)" }}
                      >
                        <Icon className="text-sm text-[var(--accent-primary)]" aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span>Dhaka · Remote Worldwide</span>
                    </span>
                    <Link
                      href={isBn ? "/bn/work" : "/work"}
                      className="text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{isBn ? "কেস স্টাডি" : "Work"}</span>
                      <FiArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            01 — CORE CAPABILITIES & DELIVERABLES GRID (2x2)
           ═════════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 sm:py-24 border-t border-[var(--border)]"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="section-eyebrow">
                    {isBn ? "০১ / সার্ভিসসমূহ" : "01 / Offerings"}
                  </span>
                  <span className="h-px w-12 bg-[var(--border-strong)]" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {tx.servicesH2}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
                {tx.servicesDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servicesBilingual.map((svc, idx) => {
                const Icon = svc.icon;
                const d = svc[lang];
                const isSecondary = idx % 2 === 1;

                return (
                  <article
                    key={d.title}
                    className="relative rounded-3xl border border-[var(--border)] hover:border-[var(--accent-primary)]/45 p-7 sm:p-8 shadow-card transition-all duration-200 flex flex-col justify-between gap-6 overflow-hidden"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[90px] opacity-[0.1]"
                      style={{
                        background: isSecondary
                          ? "radial-gradient(circle, var(--accent-secondary), transparent 70%)"
                          : "radial-gradient(circle, var(--accent-primary), transparent 70%)",
                      }}
                    />

                    <div className="relative z-10 space-y-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <span
                            className="font-mono text-[11px] font-bold tracking-wider"
                            style={{
                              color: isSecondary
                                ? "var(--accent-secondary)"
                                : "var(--accent-primary)",
                            }}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                            {d.title}
                          </h3>
                          <p
                            className="font-mono text-xs font-medium"
                            style={{
                              color: isSecondary
                                ? "var(--accent-secondary)"
                                : "var(--accent-primary)",
                            }}
                          >
                            {d.subtitle}
                          </p>
                        </div>

                        <div
                          className="w-11 h-11 rounded-2xl border flex items-center justify-center flex-shrink-0"
                          style={{
                            background: isSecondary
                              ? "var(--accent-secondary-soft)"
                              : "var(--accent-soft)",
                            borderColor: isSecondary
                              ? "color-mix(in srgb, var(--accent-secondary) 28%, transparent)"
                              : "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                            color: isSecondary
                              ? "var(--accent-secondary)"
                              : "var(--accent-primary)",
                          }}
                        >
                          <Icon className="text-lg" aria-hidden="true" />
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {d.description}
                      </p>

                      <ul className="space-y-2.5 pt-2">
                        {d.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                          >
                            <FiCheckCircle
                              className="w-4 h-4 flex-shrink-0 mt-0.5 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-[var(--border)]">
                      <a
                        href="#contact-form"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        <span>
                          {isBn ? "এই সার্ভিস নিয়ে কথা বলুন" : "Discuss this scope"}
                        </span>
                        <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            02 — 4-STEP ENGINEERING PROCESS RAIL
           ═════════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 sm:py-24 border-t border-[var(--border)]"
          style={{ background: "var(--bg-base)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="section-eyebrow">
                    {isBn ? "০২ / কাজের প্রক্রিয়া" : "02 / Workflow"}
                  </span>
                  <span className="h-px w-12 bg-[var(--border-strong)]" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {tx.processH2}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
                {tx.processDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processBilingual.map((step) => {
                const d = step[lang];
                return (
                  <div
                    key={step.step}
                    className="rounded-3xl border border-[var(--border)] p-6 shadow-card flex flex-col justify-between gap-4"
                    style={{ background: "var(--bg-surface)" }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl font-mono text-sm font-bold bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/25">
                        {step.step}
                      </span>
                      <span className="h-px flex-1 bg-[var(--border)] ml-2" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {d.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {d.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            03 — ENGAGEMENT & PRICING MODELS
           ═════════════════════════════════════════════════════════════════ */}
        <section
          className="py-20 sm:py-24 border-t border-[var(--border)]"
          style={{ background: "var(--bg-surface)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)] mb-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="section-eyebrow">
                    {isBn ? "০৩ / এনগেজমেন্ট মডেল" : "03 / Engagement Models"}
                  </span>
                  <span className="h-px w-12 bg-[var(--border-strong)]" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                  {tx.pricingH2}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
                {tx.pricingDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {tx.pricingTiers.map((tier, idx) => (
                <div
                  key={tier.label}
                  className="rounded-3xl border border-[var(--border)] hover:border-[var(--accent-primary)]/45 p-7 shadow-card transition-all flex flex-col justify-between gap-5"
                  style={{ background: "var(--bg-base)" }}
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {tier.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {tier.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[var(--border)]">
                    <a
                      href="#contact-form"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <span>{tx.pricingBtn}</span>
                      <FiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-start">
              <a
                href="#contact-form"
                id="pricing-contact-cta"
                className="btn-primary px-6 py-3.5 text-sm"
              >
                <FiMail className="w-4 h-4" aria-hidden="true" />
                <span>{tx.pricingBtn}</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════════
            04 — PROJECT BRIEF & DIRECT INQUIRY STUDIO
           ═════════════════════════════════════════════════════════════════ */}
        <section
          id="contact-form"
          className="py-20 sm:py-28 border-t border-[var(--border)]"
          style={{ background: "var(--bg-base)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left 5 Columns — Direct Pitch & Channels */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <span className="section-eyebrow">
                    {isBn ? "০৪ / প্রজেক্ট শুরু করুন" : "04 / Start a Project"}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                    {tx.bannerH2}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {tx.bannerDesc}
                  </p>
                </div>

                {/* Direct Contact Dossier */}
                <div
                  className="rounded-3xl border border-[var(--border-strong)] p-6 shadow-card space-y-5"
                  style={{ background: "var(--bg-surface)" }}
                >
                  <div className="flex items-center gap-3.5 pb-4 border-b border-[var(--border)]">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[var(--border-strong)] flex-shrink-0">
                      <img
                        src="/images/portrait-cafe.jpg"
                        alt="Zahid Hasan Tonmoy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[var(--text-primary)] truncate">
                        Zahid Hasan Tonmoy
                      </p>
                      <p className="font-mono text-[11px] text-[var(--text-secondary)] truncate">
                        MERN · Next.js · AI Agent Developer
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <p className="text-[var(--text-secondary)]">
                      {tx.emailLabel}{" "}
                      <a
                        href="mailto:zahidhasantonmoy.dev@gmail.com"
                        id="mailto-fallback"
                        className="font-mono font-semibold text-[var(--accent-primary)] hover:underline break-all"
                      >
                        zahidhasantonmoy.dev@gmail.com
                      </a>
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <a
                        href="https://wa.me/8801850077786"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost px-3.5 py-2 text-xs font-mono"
                      >
                        <FaWhatsapp className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href="https://github.com/zahidhasantonmoy"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="w-9 h-9 rounded-xl border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                        style={{ background: "var(--bg-base)" }}
                      >
                        <FaGithub size={16} aria-hidden="true" />
                      </a>
                      <a
                        href="https://www.linkedin.com/in/zahidhasantonmoy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="w-9 h-9 rounded-xl border border-[var(--border)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors"
                        style={{ background: "var(--bg-base)" }}
                      >
                        <FaLinkedin size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 7 Columns — Interactive Brief Form */}
              <div className="lg:col-span-7">
                <div
                  className="rounded-3xl border border-[var(--border-strong)] p-6 sm:p-9 shadow-card"
                  style={{ background: "var(--bg-surface)" }}
                >
                  <div className="mb-6 pb-5 border-b border-[var(--border)]">
                    <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {tx.formH2}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{tx.formDesc}</p>
                  </div>
                  <MiniContactForm lang={lang} tx={tx} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
