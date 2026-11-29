"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaMedium, FaDev, FaCoffee } from 'react-icons/fa';
import { FiArrowRight, FiBookOpen, FiMail, FiMapPin } from 'react-icons/fi';
import TypewriterText from './TypewriterText';

interface HeroProps {
  name: string;
  title: string;
}

const socialLinks = [
  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub profile', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn profile', icon: FaLinkedin },
  { href: 'https://x.com/zahidhasan_bd', label: 'Twitter / X profile', icon: FaTwitter },
  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium profile', icon: FaMedium },
  { href: 'https://dev.to/zahidhasantonmoy', label: 'Dev.to profile', icon: FaDev },
  { href: 'https://www.facebook.com/zahidhasantonmoybd', label: 'Facebook profile', icon: FaFacebook },
  { href: 'https://buymeacoffee.com/zahidhasantonmoy', label: 'Buy Me a Coffee', icon: FaCoffee },
];

const Hero = ({ name }: HeroProps) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      {/* Subtle Futuristic Grid & Ambient Radial Glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_40%,transparent_100%)]" />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(ellipse, var(--accent-primary), transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 right-0 w-[420px] h-[360px] rounded-full blur-[110px] opacity-15"
          style={{ background: 'radial-gradient(ellipse, var(--accent-secondary), transparent 70%)' }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative mb-6"
          >
            <div
              className="p-[2px] rounded-full shadow-glow-sm"
              style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
            >
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-[var(--bg-surface)]">
                <Image
                  src="/images/profile.jpg"
                  alt="Zahid Hasan Tonmoy — MERN Full Stack Developer & AI Agent Developer"
                  fill
                  sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
            <span
              title="Available for work"
              className="absolute bottom-1 right-1 flex h-4 w-4 rounded-full ring-4 ring-[var(--bg-base)] bg-[var(--success)]"
            />
          </motion.div>

          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-6 border"
            style={{
              background: 'rgba(34, 197, 94, 0.08)',
              borderColor: 'rgba(34, 197, 94, 0.25)',
              color: 'var(--success)',
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span>Available for Freelance &amp; Full-time Roles</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4 leading-[1.08]"
          >
            Hi, I&apos;m <span className="gradient-text">{name}</span>
          </motion.h1>

          {/* Rotating Role */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-lg sm:text-2xl md:text-3xl font-medium text-[var(--text-secondary)] mb-5 min-h-[2.25rem] flex items-center justify-center"
          >
            <TypewriterText
              texts={['MERN Full Stack Developer', 'AI Agent Developer', 'Data Analyst', 'Digital Marketer']}
              typingSpeed={80}
              deleteSpeed={40}
              delay={2000}
              className="font-semibold text-[var(--text-primary)]"
            />
          </motion.div>

          {/* Concise Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed mb-8"
          >
            I design and engineer end-to-end web applications, intelligent AI agent workflows, and data-driven software products — focused on clean architecture, speed, and real-world impact.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-10"
          >
            <a href="#projects" className="btn-primary w-full sm:w-auto px-7 py-3.5 text-sm">
              <span>Explore Projects</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link href="/blog" className="btn-ghost w-full sm:w-auto px-6 py-3.5 text-sm">
              <FiBookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Read Blog</span>
            </Link>
            <a href="#contact" className="btn-ghost w-full sm:w-auto px-6 py-3.5 text-sm">
              <FiMail className="w-4 h-4" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Quick Snapshot Metrics (Strictly Factual) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="grid grid-cols-3 gap-3 sm:gap-6 w-full max-w-xl mb-9 p-4 rounded-2xl surface-card"
          >
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">9+</p>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5">Shipped Projects</p>
            </div>
            <div className="text-center border-x border-[var(--border)] px-2">
              <p className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">MERN &amp; AI</p>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5">Core Focus</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] inline-flex items-center gap-1 justify-center">
                <FiMapPin className="w-4 h-4 text-[var(--accent-secondary)] hidden sm:inline" aria-hidden="true" />
                Dhaka
              </p>
              <p className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5">Bangladesh &middot; Remote</p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-200 focus-ring"
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
