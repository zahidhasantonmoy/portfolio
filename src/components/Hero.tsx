"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaMedium, FaDev } from 'react-icons/fa';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiPlay,
  FiPause,
  FiVolume2,
  FiVolumeX,
  FiMaximize2,
  FiX,
  FiCopy,
  FiCheck,
  FiUser,
  FiVideo,
} from 'react-icons/fi';
import toast from 'react-hot-toast';

interface HeroProps {
  name: string;
  title: string;
}

const SOCIALS = [
  { href: 'https://github.com/zahidhasantonmoy', label: 'GitHub', icon: FaGithub },
  { href: 'https://www.linkedin.com/in/zahidhasantonmoy/', label: 'LinkedIn', icon: FaLinkedin },
  { href: 'https://x.com/zahidhasan_bd', label: 'X / Twitter', icon: FaTwitter },
  { href: 'https://dev.to/zahidhasantonmoy', label: 'DEV.to', icon: FaDev },
  { href: 'https://medium.com/@zahidhasantonmoy', label: 'Medium', icon: FaMedium },
];

const CORE_STACK = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Python', 'AI Agents'];
const EMAIL = 'zahidhasantonmoy.dev@gmail.com';

const Hero = ({ name }: HeroProps) => {
  const [cardMode, setCardMode] = useState<'video' | 'portrait'>('video');
  const [bgPaused, setBgPaused] = useState(false);
  const [introMuted, setIntroMuted] = useState(true);
  const [cinemaModalOpen, setCinemaModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCinemaModalOpen(false);
    };
    if (cinemaModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [cinemaModalOpen]);

  const toggleBgVideo = () => {
    const video = bgVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setBgPaused(false);
    } else {
      video.pause();
      setBgPaused(true);
    }
  };

  const toggleIntroMute = () => {
    const video = introVideoRef.current;
    const nextMuted = !introMuted;
    setIntroMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted) {
        video.play().catch(() => {});
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy email');
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-[#060911] text-white"
    >
      {/* ═══════════════════════════════════════════════════════
          CINEMATIC FULL-BLEED DHAKA NIGHT VIDEO BACKDROP
         ═══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          ref={bgVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          className="w-full h-full object-cover object-center scale-[1.02]"
        >
          <source src="/videos/hero-dhaka-night.mp4" type="video/mp4" />
        </video>

        {/* Directional atmospheric scrim: crisp contrast left, luminous Dhaka night sky right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(6,9,17,0.92) 0%, rgba(6,9,17,0.74) 48%, rgba(6,9,17,0.42) 100%)',
          }}
        />

        {/* Top header legibility vignette */}
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background: 'linear-gradient(to bottom, rgba(6,9,17,0.75), transparent)',
          }}
        />

        {/* Subtle futuristic cyan/emerald radial accent echoing the video light trails */}
        <div
          className="absolute top-1/4 left-1/3 w-[560px] h-[360px] rounded-full blur-[140px] opacity-20"
          style={{ background: 'radial-gradient(circle, #2dd4bf, transparent 70%)' }}
        />

        {/* Seamless bottom blend into the page's active Dark/Light theme canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background: 'linear-gradient(to top, var(--bg-base) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* ═══════════════════════════════════════════════════════
          FOREGROUND — ASYMMETRICAL CINEMA COMPOSITION
         ═══════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT 7 COLUMNS — Identity, Value Proposition & Clear Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Live Dhaka Signal Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 backdrop-blur-md text-xs font-mono text-slate-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-emerald-300 font-semibold">Available for Work</span>
              <span className="text-white/25">&middot;</span>
              <span className="text-slate-300">Dhaka, BD / Remote</span>
            </motion.div>

            {/* Monumental Display Title */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="space-y-2.5"
            >
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[66px] font-bold tracking-[-0.035em] leading-[1.03] text-white">
                {name}
              </h1>
              <p className="font-display text-2xl sm:text-3xl xl:text-[38px] font-semibold tracking-[-0.025em] leading-[1.12] bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-200 bg-clip-text text-transparent">
                Full-Stack &amp; AI Agent Engineer
              </p>
            </motion.div>

            {/* Crisp Value Statement */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed"
            >
              Building production-grade MERN &amp; Next.js applications, autonomous AI agent workflows, and data-driven software from Dhaka for teams worldwide.
            </motion.p>

            {/* Clear Action Hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-emerald-400 hover:bg-emerald-300 text-[#05231a] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_30px_-10px_rgba(52,211,153,0.55)]"
              >
                <span>Explore Projects</span>
                <FiArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setCinemaModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 backdrop-blur-md transition-all duration-200"
              >
                <span className="w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-300 inline-flex items-center justify-center">
                  <FiPlay className="w-3 h-3 ml-0.5" aria-hidden="true" />
                </span>
                <span>Watch Desk Intro</span>
              </button>

              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-300 hover:text-emerald-300 transition-colors"
              >
                <span>Engineering Blog</span>
                <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Bottom Proof Metrics + Social Rail */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="flex items-center gap-6">
                <div>
                  <p className="font-display text-xl font-bold text-white leading-none">9+</p>
                  <p className="font-mono text-[11px] text-slate-400 mt-1">Shipped Systems</p>
                </div>
                <div className="h-7 w-px bg-white/15" />
                <div>
                  <p className="font-display text-xl font-bold text-white leading-none">MERN + AI</p>
                  <p className="font-mono text-[11px] text-slate-400 mt-1">Core Discipline</p>
                </div>
                <div className="h-7 w-px bg-white/15 hidden sm:block" />
                <div className="hidden sm:block">
                  <p className="font-display text-xl font-bold text-white leading-none">EN / বাংলা</p>
                  <p className="font-mono text-[11px] text-slate-400 mt-1">Tech Writing</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {SOCIALS.map(({ href, label, icon: Icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 text-slate-300 hover:text-white inline-flex items-center justify-center transition-colors"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT 5 COLUMNS — Interactive Desk Video / Portrait Cinema Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0c111d]/75 backdrop-blur-2xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              {/* Card Top HUD Bar */}
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>{cardMode === 'video' ? 'DESK_INTRO.MP4' : 'PORTRAIT_EDIT.JPG'}</span>
                </div>

                {/* Video / Portrait Switcher */}
                <div className="inline-flex p-0.5 rounded-lg bg-white/[0.06] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setCardMode('video')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      cardMode === 'video'
                        ? 'bg-emerald-400 text-[#05231a] font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <FiVideo className="w-3 h-3" />
                    <span>Intro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardMode('portrait')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      cardMode === 'portrait'
                        ? 'bg-emerald-400 text-[#05231a] font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <FiUser className="w-3 h-3" />
                    <span>Photo</span>
                  </button>
                </div>
              </div>

              {/* Media Viewport */}
              <div className="relative aspect-[16/11] w-full bg-black overflow-hidden group">
                {cardMode === 'video' ? (
                  <>
                    <video
                      ref={introVideoRef}
                      autoPlay
                      loop
                      muted={introMuted}
                      playsInline
                      preload="metadata"
                      poster="/images/intro-poster.jpg"
                      className="w-full h-full object-cover"
                    >
                      <source src="/videos/intro.mp4" type="video/mp4" />
                    </video>

                    {/* Video Quick Controls */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleIntroMute}
                        aria-label={introMuted ? 'Unmute desk intro' : 'Mute desk intro'}
                        className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
                      >
                        {introMuted ? <FiVolumeX className="w-3.5 h-3.5" /> : <FiVolume2 className="w-3.5 h-3.5 text-emerald-300" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCinemaModalOpen(true)}
                        aria-label="Expand intro video"
                        className="w-8 h-8 rounded-lg bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 text-white inline-flex items-center justify-center transition-colors"
                      >
                        <FiMaximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                ) : (
                  <Image
                    src="/images/portrait-cafe.jpg"
                    alt="Zahid Hasan Tonmoy portrait"
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top"
                  />
                )}
              </div>

              {/* Bottom Engineering Stack + Instant Copy Email */}
              <div className="p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-white/[0.06] text-slate-200 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Direct Contact
                    </p>
                    <p className="font-mono text-xs text-slate-200 truncate">{EMAIL}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs bg-white/[0.08] hover:bg-emerald-400 hover:text-[#05231a] text-white border border-white/10 transition-colors flex-shrink-0"
                  >
                    {copied ? <FiCheck className="w-3.5 h-3.5" /> : <FiCopy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Ambient Background Control */}
        <div className="mt-10 sm:mt-12 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="hidden sm:inline">23.8103° N, 90.4125° E &middot; DHAKA NIGHT STUDIO</span>
          <button
            type="button"
            onClick={toggleBgVideo}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/35 hover:bg-black/55 border border-white/10 text-slate-300 hover:text-white backdrop-blur-md transition-colors ml-auto"
          >
            {bgPaused ? <FiPlay className="w-3 h-3" /> : <FiPause className="w-3 h-3" />}
            <span>{bgPaused ? 'Play Ambient' : 'Pause Ambient'}</span>
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          CINEMA INTRO VIDEO LIGHTBOX MODAL
         ═══════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {cinemaModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCinemaModalOpen(false)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/15 bg-[#090c14] shadow-2xl"
            >
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Zahid Hasan Tonmoy — Desk Intro</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCinemaModalOpen(false)}
                  aria-label="Close video modal"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
              <video
                autoPlay
                controls
                playsInline
                poster="/images/intro-poster.jpg"
                className="w-full max-h-[75vh] bg-black"
              >
                <source src="/videos/intro.mp4" type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
