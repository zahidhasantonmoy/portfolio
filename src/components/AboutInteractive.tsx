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
  SparklesIcon,
  BoltIcon,
  ShieldCheckIcon,
  AcademicCapIcon,
  TrophyIcon,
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

type MediaTab = "reel" | "cafe" | "street";
type LensId = "build" | "think" | "roots";

const SILK_EASE = [0.22, 1, 0.36, 1] as const;
const SPRING_PILL = { type: "spring", stiffness: 420, damping: 32 } as const;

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

const STORY_LENSES: Array<{
  id: LensId;
  label: string;
  syncedMedia: MediaTab;
  items: Array<{
    num: string;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
}> = [
  {
    id: "build",
    label: "What I Build",
    syncedMedia: "reel",
    items: [
      {
        num: "01",
        title: "Full-Stack Web Platforms",
        desc: "Production Next.js, React, Node.js & PostgreSQL apps built for speed and clean scale.",
        icon: CodeBracketSquareIcon,
      },
      {
        num: "02",
        title: "Autonomous AI Agents & ML",
        desc: "Practical LLM workflows, Python pipelines, and data-driven predictive tools.",
        icon: CpuChipIcon,
      },
      {
        num: "03",
        title: "Mobile, Security & Edge",
        desc: "Flutter apps, zero-knowledge PWA encryption suites, and SEO-ready launches.",
        icon: RocketLaunchIcon,
      },
    ],
  },
  {
    id: "think",
    label: "How I Think",
    syncedMedia: "cafe",
    items: [
      {
        num: "01",
        title: "Clarity Over Complexity",
        desc: "Software should feel obvious in 3 seconds — never hidden behind technical jargon.",
        icon: SparklesIcon,
      },
      {
        num: "02",
        title: "Obsessed With Speed",
        desc: "Fast loads, crisp micro-motion, and clean architecture that never fights the user.",
        icon: BoltIcon,
      },
      {
        num: "03",
        title: "Ship Real Outcomes",
        desc: "Every line of code exists to solve a real user or business bottleneck reliably.",
        icon: ShieldCheckIcon,
      },
    ],
  },
  {
    id: "roots",
    label: "My Roots",
    syncedMedia: "street",
    items: [
      {
        num: "01",
        title: "B.Sc in CSE · BUBT",
        desc: "Computer Science & Engineering foundation grounded in systems, data, and AI.",
        icon: AcademicCapIcon,
      },
      {
        num: "02",
        title: "2nd Place · Project Showcase '24",
        desc: "Awarded in BUBT CSE Software Engineering Showcase for practical product craft.",
        icon: TrophyIcon,
      },
      {
        num: "03",
        title: "Mirpur, Dhaka → Worldwide",
        desc: "Collaborating with founders and teams remotely across English & বাংলা.",
        icon: MapPinIcon,
      },
    ],
  },
];

const QUICK_PROOF = [
  { value: "9+", label: "Shipped Products" },
  { value: "2nd", label: "BUBT Showcase '24" },
  { value: "EN / বাং", label: "Bilingual Craft" },
] as const;

/** Matching Compact Architectural Visual Stage (Same DNA as HeroMediaStage!) */
function AboutArchitecturalStage({
  activeTab,
  onSelectTab,
  isFinePointer,
}: {
  activeTab: MediaTab;
  onSelectTab: (tab: MediaTab) => void;
  isFinePointer: boolean;
}) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(30);
  const rotateX = useSpring(rawY, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 210, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.26), transparent 64%)`;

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

  useEffect(() => {
    if (activeTab === "reel" && videoActivated && videoRef.current && !prefersReduced) {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeTab, videoActivated, prefersReduced]);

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
    rawX.set((px - 0.5) * 9);
    rawY.set((0.5 - py) * 9);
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
      initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: SILK_EASE }}
      className="flex flex-col gap-4 max-w-[340px] sm:max-w-[365px] mx-auto lg:mx-0 w-full"
    >
      {/* Compact Architectural Frame Matching Hero's Exact Craft */}
      <div className="relative py-4 px-3" style={{ perspective: 1100 }}>
        {/* 4 Editorial Corner Registration Brackets */}
        <span
          aria-hidden="true"
          className="absolute top-1 left-0 w-5 h-5 border-t-2 border-l-2 border-[var(--accent-primary)] rounded-tl-md pointer-events-none opacity-75"
        />
        <span
          aria-hidden="true"
          className="absolute top-1 right-0 w-5 h-5 border-t-2 border-r-2 border-[var(--border-strong)] rounded-tr-md pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-0 w-5 h-5 border-b-2 border-l-2 border-[var(--border-strong)] rounded-bl-md pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1 right-0 w-5 h-5 border-b-2 border-r-2 border-[var(--accent-primary)] rounded-br-md pointer-events-none opacity-75"
        />

        {/* Offset Counter-Rotating Backing Card */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : isHovered
                ? { rotate: 4, x: 7, y: 7 }
                : { rotate: 2.5, x: 2, y: 2 }
          }
          transition={{ type: "spring", stiffness: 250, damping: 22 }}
          className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-[#ECE9E0] via-[#EFF6FA] to-[#0077B6]/25 dark:from-[#1B2030] dark:via-[#141824] dark:to-[#38BDF8]/25 border border-[var(--border-strong)] pointer-events-none"
        />

        {/* Main Frame with Slow Rotating Cobalt Conic Rim Light */}
        <motion.div
          onPointerEnter={() => setIsHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            isFinePointer && !prefersReduced
              ? { rotateX, rotateY, transformStyle: "preserve-3d" }
              : undefined
          }
          className="relative rounded-[2rem] p-[2px] overflow-hidden shadow-[0_20px_50px_-16px_rgba(17,24,39,0.22)] dark:shadow-[0_24px_56px_-14px_rgba(0,0,0,0.75)]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-[40%] brand-orbit-spin opacity-65 dark:opacity-80 pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, #0077B6 70deg, #38BDF8 120deg, transparent 185deg, transparent 360deg)",
            }}
          />

          <div className="relative rounded-[calc(2rem-2px)] p-2 bg-[var(--bg-surface)]">
            <div className="relative aspect-[4/4.4] rounded-[1.5rem] overflow-hidden bg-[#111827]">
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
                        opacity: activeTab === "reel" ? 1 : 0.35,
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
                  height={704}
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

              {/* Layer 2: Studio Portrait */}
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
                        scale: isHovered && activeTab === "cafe" ? 1.04 : 1,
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
                  height={704}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>

              {/* Layer 3: Dhaka Portrait */}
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
                        scale: isHovered && activeTab === "street" ? 1.04 : 1,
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
                  height={704}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>

              {/* Minimal Corner Mute/Play Controls (Only when Reel is active) */}
              <AnimatePresence>
                {activeTab === "reel" && (
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: SILK_EASE }}
                    className="absolute bottom-3 right-3 z-30 flex items-center gap-2"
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
          </div>
        </motion.div>
      </div>

      {/* Tactile 3-Thumbnail Filmstrip Dock */}
      <div
        role="group"
        aria-label="About visual gallery"
        className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm"
      >
        {MEDIA_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClick();
                if (item.id === "reel") setVideoActivated(true);
                onSelectTab(item.id);
              }}
              onMouseEnter={() => playHover()}
              aria-pressed={active}
              className="group relative flex items-center gap-2 p-1.5 rounded-xl min-h-[44px] text-left transition-colors focus-ring cursor-pointer overflow-hidden"
            >
              {active && (
                <motion.span
                  layoutId="aboutMediaActive"
                  transition={SPRING_PILL}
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

/** Interactive Cursor-Spotlight Row Inside the 3-Lens Story Switcher */
function LensFeatureRow({
  item,
  index,
  isFinePointer,
}: {
  item: (typeof STORY_LENSES)[number]["items"][number];
  index: number;
  isFinePointer: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}% ${mouseY}%, rgba(0, 119, 182, 0.11), transparent 72%)`;

  const Icon = item.icon;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, x: 14 }}
      animate={{ opacity: 1, x: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, x: -10 }}
      transition={{ duration: 0.32, delay: prefersReduced ? 0 : index * 0.06, ease: SILK_EASE }}
      whileHover={prefersReduced ? undefined : { x: 4 }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={(e) => {
        if (!isFinePointer || prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(Math.round(((e.clientX - rect.left) / rect.width) * 100));
        mouseY.set(Math.round(((e.clientY - rect.top) / rect.height) * 100));
      }}
      className="group relative flex items-start gap-4 p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-strong)] shadow-editorial-sm transition-colors overflow-hidden"
    >
      {isFinePointer && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
        />
      )}

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : hovered
              ? { scale: 1.08, rotate: -5 }
              : { scale: 1, rotate: 0 }
        }
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        className="relative z-10 w-11 h-11 rounded-xl bg-[var(--bg-tint)] border border-[var(--border)] text-[var(--accent-primary)] flex items-center justify-center flex-shrink-0"
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </motion.div>

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)]">
            {item.title}
          </h3>
          <span className="font-mono text-[11px] text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors flex-shrink-0">
            {item.num}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
          {item.desc}
        </p>
      </div>

      {/* Subtle Left Cobalt Accent Indicator on Hover */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleY: hovered ? 1 : 0 }}
        transition={{ duration: 0.24, ease: SILK_EASE }}
        className="absolute left-0 top-3 bottom-3 w-[2.5px] rounded-full bg-[var(--accent-primary)] origin-center"
      />
    </motion.div>
  );
}

export default function AboutInteractive({ paragraphs: _paragraphs }: AboutInteractiveProps) {
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [activeLens, setActiveLens] = useState<LensId>("build");
  const [activeMedia, setActiveMedia] = useState<MediaTab>("reel");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setIsFinePointer(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const currentLens = STORY_LENSES.find((l) => l.id === activeLens) || STORY_LENSES[0];

  const handleSelectLens = (lens: (typeof STORY_LENSES)[number]) => {
    if (lens.id === activeLens) return;
    playClick();
    setActiveLens(lens.id);
    setActiveMedia(lens.syncedMedia);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      {/* Z-Pattern Grid: Left 5 Cols Sculptural Stage + Right 7 Cols Interactive Editorial Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* LEFT 5 COLS — Matching Compact Architectural Media Stage */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <AboutArchitecturalStage
            activeTab={activeMedia}
            onSelectTab={setActiveMedia}
            isFinePointer={isFinePointer}
          />
        </div>

        {/* RIGHT 7 COLS — 3-Second Instant-Clarity Interactive Dossier */}
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
          {/* Chapter Eyebrow + Drawing Hairline + Ghost Serif Numeral */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: SILK_EASE }}
            className="relative space-y-3"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-serif italic text-[6.5rem] sm:text-[8.5rem] leading-none text-[var(--text-primary)] opacity-[0.045] absolute -top-10 -left-3 sm:-top-12 sm:-left-5"
            >
              01
            </span>
            <div className="relative z-10 inline-flex items-center gap-3">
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

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.1] text-[var(--text-primary)]">
              I turn complex ideas into{" "}
              <span className="font-serif italic font-normal text-[2.25rem] sm:text-[2.85rem] lg:text-[3.15rem] text-[var(--accent-primary)]">
                effortless software.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Full-Stack Engineer &amp; AI Builder based in Dhaka — focused on clean architecture, fast interfaces, and practical AI systems people genuinely enjoy using.
            </p>
          </motion.div>

          {/* Interactive 3-Lens Spring Story Switcher (Syncs with Visual Stage!) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: SILK_EASE }}
            className="space-y-4"
          >
            <div
              role="tablist"
              aria-label="About Zahid lenses"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-sm"
            >
              {STORY_LENSES.map((lens) => {
                const active = activeLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectLens(lens)}
                    onMouseEnter={() => playHover()}
                    className={`relative min-h-[40px] px-4 rounded-full text-xs sm:text-[13px] transition-colors focus-ring cursor-pointer ${
                      active
                        ? "font-semibold text-[#FAF9F6] dark:text-[#0C0E14]"
                        : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutLensPill"
                        transition={SPRING_PILL}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#111827] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{lens.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated 3-Row Scannable Content Panel */}
            <div role="tabpanel" className="min-h-[258px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentLens.id}
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  {currentLens.items.map((item, idx) => (
                    <LensFeatureRow
                      key={item.title}
                      item={item}
                      index={idx}
                      isFinePointer={isFinePointer}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Clean Hairline Authority Strip (Instant Scannable Credibility) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.16, ease: SILK_EASE }}
            className="pt-5 border-t border-[var(--border)] grid grid-cols-3 gap-4"
          >
            {QUICK_PROOF.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="group"
              >
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {stat.value}
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
