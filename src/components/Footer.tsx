"use client";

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

      <footer className="relative bg-[#03045E] text-[#CAF0F8] border-t border-[#0077B6]/40 overflow-hidden">
        {/* Luminous top ocean horizon hairline */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0077B6] via-[#00B4D8] to-[#90E0EF]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, #00B4D8 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#0077B6]/35">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0077B6] to-[#00B4D8] text-white font-display font-extrabold text-sm flex items-center justify-center shadow-lg">
                  ZT
                </span>
                <div>
                  <p className="font-display font-bold text-lg text-white leading-tight">
                    Zahid Hasan Tonmoy
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#90E0EF]">
                    Dhaka, Bangladesh · 23.81° N
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#CAF0F8]/80 leading-relaxed max-w-sm">
                MERN Full-Stack Engineer, Data Analyst &amp; AI Agent Developer building resilient web platforms, intelligent tools, and fast digital products.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0077B6]/30 border border-[#00B4D8]/40 text-xs font-medium text-[#CAF0F8]">
                <span className="w-2 h-2 rounded-full bg-[#00B4D8] animate-pulse" />
                Available for freelance &amp; full-time roles
              </div>
            </div>

            {/* Explore Links */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#90E0EF] font-semibold">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Case Studies &amp; Work
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Start a Conversation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Writing & Resources */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#90E0EF] font-semibold">
                Writing &amp; Channels
              </h3>
              <ul className="space-y-2.5 text-sm mb-5">
                <li>
                  <Link href="/blog" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Tech Blog (English)
                  </Link>
                </li>
                <li>
                  <Link href="/bn/blog" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    বাংলা টেক ব্লগ
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
                    Dev Journal
                  </Link>
                </li>
                <li>
                  <Link href="/links" className="text-[#CAF0F8]/85 hover:text-white transition-colors">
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
                      className="w-9 h-9 rounded-xl bg-[#0077B6]/25 border border-[#90E0EF]/25 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] hover:border-[#00B4D8] inline-flex items-center justify-center transition-all duration-200"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#90E0EF]/80">
            <p>&copy; {new Date().getFullYear()} Zahid Hasan Tonmoy. All rights reserved.</p>
            <p className="font-mono text-[11px] text-[#90E0EF]/75">
              Crafted in Arctic Aqua &amp; Abyssal Midnight
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
