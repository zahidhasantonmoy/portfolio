"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  CpuChipIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
  AcademicCapIcon,
  MapPinIcon,
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  FilmIcon,
} from "@heroicons/react/24/outline";
import { useAudio } from "@/hooks/useAudio";

interface AboutInteractiveProps {
  paragraphs: string[];
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    num: "01",
    title: "AI Agents & Applied ML",
    desc: "Machine learning models, data pipelines, and practical LLM agent integrations grounded in real datasets.",
    icon: CpuChipIcon,
  },
  {
    num: "02",
    title: "Full-Stack Architecture",
    desc: "Clean Next.js, React, Node.js, and PostgreSQL/Supabase platforms engineered for speed and concurrency.",
    icon: CodeBracketSquareIcon,
  },
  {
    num: "03",
    title: "Product Execution",
    desc: "Mobile apps, PWA security suites, SEO/GEO visibility, and end-to-end deployment on edge infrastructure.",
    icon: RocketLaunchIcon,
  },
] as const;

type MediaTab = "reel" | "cafe" | "street";

const MEDIA_ITEMS: Array<{
  id: MediaTab;
  label: string;
  thumb: string;
  alt: string;
  isVideo?: boolean;
}> = [
  {
    id: "reel",
    label: "Reel",
    thumb: "/images/optimized/intro-poster.webp",
    alt: "Zahid Hasan Tonmoy 8-second intro reel",
    isVideo: true,
  },
  {
    id: "cafe",
    label: "Studio",
    thumb: "/images/optimized/portrait-cafe.webp",
    alt: "Zahid Hasan Tonmoy working at a cafe",
  },
  {
    id: "street",
    label: "Dhaka",
    thumb: "/images/optimized/portrait-street.webp",
    alt: "Zahid Hasan Tonmoy outdoors in Dhaka",
  },
];

/** Cursor-Spotlight Interactive Capability Pillar Card */
function PillarCard({
  pillar,
  index,
  isFinePointer,
}: {
  pillar: (typeof PILLARS)[number];
  index: number;
  isFinePointer: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}% ${mouseY}%, rgba(0, 119, 182, 0.12), transparent 70%)`;

  const Icon = pillar.icon;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: prefersReduced ? 0 : index * 0.08, ease: SILK_EASE }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={(e) => {
        if (!isFinePointer || prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(Math.round(((e.clientX - rect.left) / rect.width) * 100));
        mouseY.set(Math.round(((e.clientY - rect.top) / rect.height) * 100));
      }}
      className="group relative rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm hover:shadow-editorial-md p-5 flex flex-col justify-between overflow-hidden transition-colors"
    >
      {/* Subtle Radial Cursor Spotlight */}
      {isFinePointer && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
        />
      )}

      <div className="relative z-10 flex items-center justify-between mb-4">
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { scale: 1.08, rotate: -4 }
                : { scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className="w-10 h-10 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center"
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
        </motion.div>
        <span className="font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors">
          {pillar.num}
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="font-display font-bold text-base text-[var(--text-primary)] mb-1.5">
          {pillar.title}
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {pillar.desc}
        </p>
      </div>

      {/* Animated Bottom Cobalt Accent Hairline on Hover */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: SILK_EASE }}
        className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0077B6] to-[#38BDF8] origin-left"
      />
    </motion.div>
  );
}

/** Unified Sculptural Media Stage Matching HeroMediaStage's Exact Visual DNA */
function AboutMediaStage({ isFinePointer }: { isFinePointer: boolean }) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [activeTab, setActiveTab] = useState<MediaTab>("reel");
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Matching Hero 3D magnetic tilt + specular sheen
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(30);
  const rotateX = useSpring(rawY, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 200, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(300px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.24), transparent 65%)`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navConn = (
      navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    const saveData = Boolean(navConn?.saveData) || navConn?.effectiveType === "2g";

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    reducedQuery.addEventListener?.("change", handleMotionChange);

    if (!isDesktop || reducedQuery.matches || saveData || activeTab !== "reel") {
      if (activeTab !== "reel" && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return () => reducedQuery.removeEventListener?.("change", handleMotionChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVideoActivated(true);
          if (videoRef.current) {
            videoRef.current
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else if (videoRef.current) {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.3 }
    );

    if (stageRef.current) observer.observe(stageRef.current);

    return () => {
      observer.disconnect();
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, [activeTab]);

  const handleSelectTab = (tab: MediaTab) => {
    if (tab === activeTab) return;
    playClick();
    setActiveTab(tab);
    if (tab === "reel") {
      setVideoActivated(true);
      window.setTimeout(() => {
        videoRef.current
          ?.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }, 80);
    }
  };

  const togglePlay = () => {
    playClick();
    if (!videoActivated) {
      setVideoActivated(true);
      window.setTimeout(() => {
        const vid = videoRef.current;
        if (!vid) return;
        vid.muted = false;
        setIsMuted(false);
        vid
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            vid.muted = true;
            setIsMuted(true);
            vid.play().then(() => setIsPlaying(true)).catch(() => {});
          });
      }, 60);
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    playClick();
    if (!videoActivated) {
      togglePlay();
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 7);
    rawY.set((0.5 - py) * 7);
    glowX.set(Math.round(px * 100));
    glowY.set(Math.round(py * 100));
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
    glowX.set(50);
    glowY.set(30);
  };

  return (
    <motion.div
      ref={stageRef}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: SILK_EASE }}
      className="flex flex-col gap-4 max-w-[420px] mx-auto lg:ml-auto lg:mr-0 w-full"
    >
      {/* Matching Hero Sculptural Frame + Offset Counter-Rotating Backing Card */}
      <div className="relative py-1.5" style={{ perspective: 1100 }}>
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : isHovered
                ? { rotate: 3.5, x: 6, y: 6 }
                : { rotate: 2, x: 0, y: 0 }
          }
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="absolute inset-2 rounded-[2.25rem] bg-gradient-to-br from-[#E5E2D9] via-[#EFF6FA] to-[#0077B6]/20 dark:from-[#1B2030] dark:via-[#141824] dark:to-[#38BDF8]/20 border border-[var(--border)] pointer-events-none"
        />

        <motion.div
          onPointerEnter={() => setIsHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            isFinePointer && !prefersReduced
              ? { rotateX, rotateY, transformStyle: "preserve-3d" }
              : undefined
          }
          className="relative rounded-[2.25rem] p-2 bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-editorial-lg"
        >
          <div className="relative aspect-[4/4.6] rounded-[1.8rem] overflow-hidden bg-[#111827]">
            {/* Specular Cursor Glint */}
            {isFinePointer && !prefersReduced && (
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300"
                style={{ background: sheenBg, opacity: isHovered ? 1 : 0 }}
                aria-hidden="true"
              />
            )}

            {/* Layer 1: Intro Reel */}
            <motion.div
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: activeTab === "reel" ? 1 : 0 }
                  : {
                      clipPath:
                        activeTab === "reel"
                          ? "inset(0% 0% 0% 0%)"
                          : "inset(0% 0% 100% 0%)",
                      opacity: activeTab === "reel" ? 1 : 0.3,
                    }
              }
              transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: SILK_EASE }}
              className={`absolute inset-0 ${
                activeTab === "reel" ? "z-10 pointer-events-auto" : "z-0 pointer-events-none"
              }`}
              aria-hidden={activeTab !== "reel"}
            >
              <img
                src="/images/optimized/intro-poster.webp"
                alt="Zahid Hasan Tonmoy intro reel"
                width={640}
                height={736}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              {videoActivated && (
                <video
                  ref={videoRef}
                  poster="/images/optimized/intro-poster.webp"
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source src="/videos/intro.mp4" type="video/mp4" />
                </video>
              )}
            </motion.div>

            {/* Layer 2: Cafe Portrait */}
            <motion.div
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: activeTab === "cafe" ? 1 : 0 }
                  : {
                      clipPath:
                        activeTab === "cafe"
                          ? "inset(0% 0% 0% 0%)"
                          : "inset(100% 0% 0% 0%)",
                      scale: isHovered && activeTab === "cafe" ? 1.03 : 1,
                    }
              }
              transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: SILK_EASE }}
              className={`absolute inset-0 ${
                activeTab === "cafe" ? "z-10" : "z-0 pointer-events-none"
              }`}
              aria-hidden={activeTab !== "cafe"}
            >
              <img
                src="/images/optimized/portrait-cafe.webp"
                alt="Zahid Hasan Tonmoy working at a cafe"
                width={640}
                height={736}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Layer 3: Street Portrait */}
            <motion.div
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: activeTab === "street" ? 1 : 0 }
                  : {
                      clipPath:
                        activeTab === "street"
                          ? "inset(0% 0% 0% 0%)"
                          : "inset(100% 0% 0% 0%)",
                      scale: isHovered && activeTab === "street" ? 1.03 : 1,
                    }
              }
              transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: SILK_EASE }}
              className={`absolute inset-0 ${
                activeTab === "street" ? "z-10" : "z-0 pointer-events-none"
              }`}
              aria-hidden={activeTab !== "street"}
            >
              <img
                src="/images/optimized/portrait-street.webp"
                alt="Zahid Hasan Tonmoy outdoors in Dhaka"
                width={640}
                height={736}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Minimal Bottom-Right Mute/Play Controls (Only when Intro Reel is active) */}
            <AnimatePresence>
              {activeTab === "reel" && (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.22, ease: SILK_EASE }}
                  className="absolute bottom-3.5 right-3.5 z-30 flex items-center gap-2"
                >
                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-[#0C0E14]/75 backdrop-blur-md border border-white/20 text-white hover:bg-[#38BDF8] hover:text-[#0C0E14] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
                  >
                    {isMuted ? (
                      <SpeakerXMarkIcon className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <SpeakerWaveIcon className="w-4 h-4" aria-hidden="true" />
                    )}
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause intro video" : "Play intro video"}
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-[#FAF9F6] text-[#0C0E14] hover:bg-[#38BDF8] inline-flex items-center justify-center shadow-md transition-colors focus-ring cursor-pointer"
                  >
                    {isPlaying ? (
                      <PauseIcon className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Tactile 3-Thumbnail Filmstrip Switcher Dock */}
      <div
        role="group"
        aria-label="About visual gallery"
        className="grid grid-cols-3 gap-2.5 p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm"
      >
        {MEDIA_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              onMouseEnter={() => playHover()}
              aria-pressed={active}
              className="group relative flex items-center gap-2 p-1.5 rounded-xl min-h-[44px] text-left transition-colors focus-ring cursor-pointer overflow-hidden"
            >
              {active && (
                <motion.span
                  layoutId="aboutMediaActive"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[var(--bg-surface-soft)] border border-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 w-8 h-8 rounded-lg overflow-hidden bg-[#111827] flex-shrink-0">
                <img
                  src={item.thumb}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                {item.isVideo && (
                  <span className="absolute inset-0 bg-[#0C0E14]/35 flex items-center justify-center">
                    <FilmIcon className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  </span>
                )}
              </span>
              <span
                className={`relative z-10 text-xs truncate transition-colors ${
                  active
                    ? "font-semibold text-[var(--text-primary)]"
                    : "font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function AboutInteractive({ paragraphs }: AboutInteractiveProps) {
  const prefersReduced = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Animated Editorial Chapter Header */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.48, ease: SILK_EASE }}
        className="max-w-3xl mb-10 sm:mb-12"
      >
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
            01 · About Me
          </span>
          <motion.span
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12, ease: SILK_EASE }}
            className="h-[1px] w-12 bg-[var(--accent-primary)] origin-left"
            aria-hidden="true"
          />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] text-[var(--text-primary)]">
          Engineering with clarity, curiosity &amp;{" "}
          <span className="font-serif italic font-normal text-[2.2rem] sm:text-[2.75rem] lg:text-[3.1rem] text-[var(--accent-primary)]">
            measurable craft.
          </span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left 7 Cols: Editorial Narrative Card + 3 Cursor-Spotlight Pillars */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: SILK_EASE }}
            className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm p-6 sm:p-8 space-y-4"
          >
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`leading-relaxed ${
                  idx === 0
                    ? "text-base sm:text-lg font-medium text-[var(--text-primary)] pl-4 border-l-2 border-[var(--accent-primary)]"
                    : "text-sm sm:text-base text-[var(--text-secondary)]"
                }`}
              >
                {para}
              </p>
            ))}

            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                <AcademicCapIcon
                  className="w-4 h-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>B.Sc in CSE · BUBT</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[var(--bg-surface-soft)] border border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                <MapPinIcon
                  className="w-4 h-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>Mirpur, Dhaka, Bangladesh</span>
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PILLARS.map((pillar, index) => (
              <PillarCard
                key={pillar.title}
                pillar={pillar}
                index={index}
                isFinePointer={isFinePointer}
              />
            ))}
          </div>
        </div>

        {/* Right 5 Cols: Unified Sculptural Media Stage (Matches Hero Frame!) */}
        <div className="lg:col-span-5">
          <AboutMediaStage isFinePointer={isFinePointer} />
        </div>
      </div>
    </div>
  );
}
