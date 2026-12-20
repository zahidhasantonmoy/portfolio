import React from "react";
import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLanguage,
} from "react-icons/fa";
import {
  servicesBilingual,
  processBilingual,
  labels,
  FULL_SAME_AS,
  type Lang,
} from "./servicesData";
import MiniContactForm from "./MiniContactForm";
import ServicesFaq from "./ServicesFaq";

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
            name: isBn
              ? "ফুল-স্ট্যাক ওয়েব MVP ডেভেলপমেন্ট"
              : "Full-Stack Web MVP Development",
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
            name: isBn
              ? "API ও অটোমেশন ডেভেলপমেন্ট"
              : "API & Automation Development",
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
      <main className="min-h-screen pt-28 sm:pt-32 pb-20 bg-[var(--bg-base)] text-[var(--text-primary)]">
        {/* Unified Minimal Editorial Header */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[var(--border)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)] font-semibold">
                {tx.badge}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
                {tx.h1a}{" "}
                <span className="font-serif italic font-normal text-[var(--accent-primary)]">
                  {tx.h1b}
                </span>
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {tx.heroDesc}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#contact-form"
                  id="hire-me-primary-cta"
                  className="btn-primary rounded-full text-sm px-6 py-2.5 group"
                >
                  <FaEnvelope className="text-xs" />
                  <span>{tx.ctaPrimary}</span>
                  <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  href={isBn ? "/bn/work" : "/work"}
                  id="view-projects-btn"
                  className="btn-ghost rounded-full text-sm px-5 py-2.5"
                >
                  {tx.ctaProjects}
                </Link>
              </div>
            </div>

            <Link
              href={tx.switchHref}
              id="lang-switch-btn"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors w-fit flex-shrink-0"
              title={isBn ? "Switch to English" : "বাংলা সংস্করণে যান"}
            >
              <FaLanguage className="text-sm" /> {tx.switchLang}
            </Link>
          </div>
        </section>

        {/* 4 Services Grid */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="space-y-1.5 max-w-xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {tx.servicesH2}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {tx.servicesDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesBilingual.map((svc) => {
              const Icon = svc.icon;
              const d = svc[lang];
              return (
                <article
                  key={d.title}
                  className="flex flex-col rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] p-6 sm:p-7 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center mb-4">
                    <Icon className="text-lg" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-1">
                    {d.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--accent-primary)] mb-3">
                    {d.subtitle}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {d.description}
                  </p>
                  <ul className="space-y-2 mt-auto">
                    {d.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <FaCheckCircle className="flex-shrink-0 mt-1 text-xs text-[var(--accent-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* Simple Process Row */}
        <section className="bg-[var(--bg-surface-soft)] border-y border-[var(--border)] py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-1.5 max-w-xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {tx.processH2}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                {tx.processDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processBilingual.map((step) => {
                const d = step[lang];
                return (
                  <div
                    key={step.step}
                    className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-5 space-y-2"
                  >
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      {step.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {d.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Common Questions FAQ Accordion */}
        <ServicesFaq lang={lang} />

        {/* Engagement Models + Inquiry Form */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Engagement Models */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                  {tx.pricingH2}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {tx.pricingDesc}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] divide-y divide-[var(--border)]">
                {tx.pricingTiers.map((tier) => (
                  <div key={tier.label} className="p-5 space-y-1">
                    <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                      {tier.label}
                    </p>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {tier.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                <a
                  href="https://github.com/zahidhasantonmoy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <FaGithub size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/zahidhasantonmoy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <FaLinkedin size={14} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div id="contact-form" className="lg:col-span-7">
              <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-6 sm:p-8">
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                    {tx.formH2}
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {tx.formDesc}
                  </p>
                </div>
                <MiniContactForm lang={lang} tx={tx} />
                <p className="mt-5 text-center text-xs text-[var(--text-muted)]">
                  {tx.emailLabel}{" "}
                  <a
                    href="mailto:zahidhasantonmoy.dev@gmail.com"
                    id="mailto-fallback"
                    className="font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    zahidhasantonmoy.dev@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
