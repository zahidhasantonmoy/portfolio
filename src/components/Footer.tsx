import React from "react";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaMedium,
  FaDev,
  FaCoffee,
} from "react-icons/fa";
import NewsletterSection from "./NewsletterSection";
import BackToTopButton from "./BackToTopButton";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/zahidhasantonmoy", icon: FaGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/zahidhasantonmoy/", icon: FaLinkedin },
  { name: "X / Twitter", href: "https://x.com/zahidhasan_bd", icon: FaTwitter },
  { name: "Medium", href: "https://medium.com/@zahidhasantonmoy", icon: FaMedium },
  { name: "Dev.to", href: "https://dev.to/zahidhasantonmoy", icon: FaDev },
  { name: "Facebook", href: "https://www.facebook.com/zahidhasantonmoybd", icon: FaFacebook },
  { name: "Buy Me a Coffee", href: "https://buymeacoffee.com/zahidhasantonmoy", icon: FaCoffee },
];

const Footer = () => {
  return (
    <>
      <NewsletterSection />

      <footer className="relative bg-[#0C0E14] text-[#E5E7EB] border-t border-[#232735] overflow-hidden">
        {/* Crisp 2px Cobalt Editorial Horizon Line */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0077B6] via-[#38BDF8] to-transparent"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:py-14 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#232735]">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#111827] via-[#0077B6] to-[#38BDF8] text-[#FAF9F6] font-display font-extrabold text-xs flex items-center justify-center shadow-lg ring-1 ring-white/15">
                  ZHT
                </span>
                <div>
                  <p className="font-sans font-semibold text-base text-[#FAF9F6] leading-tight">
                    Zahid Hasan{" "}
                    <span className="font-serif italic font-normal text-xl text-[#38BDF8]">
                      Tonmoy.
                    </span>
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#848E9F]">
                    Dhaka, Bangladesh · 23.81° N
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#B4BCC8] leading-relaxed max-w-sm">
                Full-Stack Engineer &amp; AI Agent Developer crafting resilient web platforms, intelligent tools, and fast digital products.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141824] border border-[#232735] text-xs font-medium text-[#E5E7EB]">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] ocean-pulse-beat" />
                Available for freelance &amp; full-time roles
              </div>
            </div>

            {/* Explore Links */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#848E9F] font-semibold">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Case Studies &amp; Work
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Start a Conversation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Writing & Resources */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#848E9F] font-semibold">
                Writing &amp; Channels
              </h3>
              <ul className="space-y-2.5 text-sm mb-5">
                <li>
                  <Link href="/blog" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Tech Blog (English)
                  </Link>
                </li>
                <li>
                  <Link href="/bn/blog" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    বাংলা টেক ব্লগ
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Dev Journal
                  </Link>
                </li>
                <li>
                  <Link href="/links" className="text-[#B4BCC8] hover:text-[#FAF9F6] transition-colors">
                    Social Hub &amp; Links
                  </Link>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className="w-9 h-9 rounded-full bg-[#141824] border border-[#232735] text-[#B4BCC8] hover:bg-[#38BDF8] hover:text-[#0C0E14] hover:border-[#38BDF8] inline-flex items-center justify-center transition-all duration-200"
                    >
                      <Icon size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#848E9F]">
            <p>&copy; {new Date().getFullYear()} Zahid Hasan Tonmoy. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <p className="font-mono text-[11px] text-[#848E9F]">
                Warm Editorial Studio · Dhaka, BD
              </p>
              <BackToTopButton />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
