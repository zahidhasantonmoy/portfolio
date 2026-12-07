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
  MapPinIcon,
  PlayIcon,
  PauseIcon,
  PhotoIcon,
  FilmIcon,
} from "@heroicons/react/24/outline";
import { useAudio } from "@/hooks/useAudio";

type StageMode = "portrait" | "reel";

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroMediaStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { playClick, playHover } = useAudio();

  const [mode, setMode] = useState<StageMode>("portrait");
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Subtle Tier-1 Desktop 3D tilt + specular sheen (gated to pointer: fine & !reducedMotion)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(35);

  const rotateX = useSpring(rawY, { stiffness: 220, damping: 26 });
  const rotateY = useSpring(rawX, { stiffness: 220, damping: 26 });
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(202, 240, 248, 0.22), transparent 68%)`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fineQuery = window.matchMedia("(pointer: fine)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPointer = () => {
      setIsFinePointer(fineQuery.matches && !reducedQuery.matches);
    };
    syncPointer();

    const handleMotionChange = (e: MediaQueryListEvent) => {
      syncPointer();
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };

    fineQuery.addEventListener?.("change", syncPointer);
    reducedQuery.addEventListener?.("change", handleMotionChange);
    return () => {
      fineQuery.removeEventListener?.("change", syncPointer);
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  // Auto-pause video when scrolled offscreen or when switching back to portrait
  useEffect(() => {
    if (mode !== "reel") {
      if (videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (!stageRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting && !prefersReduced) {
          vid
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          vid.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [mode, videoActivated, prefersReduced]);

  const handleModeChange = (nextMode: StageMode) => {
    if (nextMode === mode) return;
    playClick();
    setMode(nextMode);
    if (nextMode === "reel") {
      setVideoActivated(true);
      window.setTimeout(() => {
        const vid = videoRef.current;
        if (!vid) return;
        vid
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }, 80);
    }
  };

  const togglePlayPause = () => {
    playClick();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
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
    rawX.set(0);
    rawY.set(0);
    glowX.set(50);
    glowY.set(35);
  };

  return (
    <div
      ref={stageRef}
      className="relative mx-auto max-w-[380px] sm:max-w-[410px] lg:max-w-[420px] lg:ml-auto lg:mr-0"
      style={{ perspective: 1000 }}
    >
      {/* Subtle Ocean Depth Aura Behind Frame */}
      <div
        className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-[#0077B6]/18 via-[#00B4D8]/16 to-[#CAF0F8]/35 dark:from-[#0077B6]/25 dark:via-[#00B4D8]/18 dark:to-[#90E0EF]/10 blur-2xl opacity-80 pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          isFinePointer && !prefersReduced
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative rounded-[2rem] p-2.5 bg-gradient-to-br from-[#CAF0F8] via-[#90E0EF]/65 to-[#0077B6]/35 dark:from-[#0077B6]/45 dark:via-[#07103B] dark:to-[#00B4D8]/35 border border-[var(--border-strong)] shadow-ocean-lg"
      >
        <div className="relative aspect-[4/4.6] sm:aspect-[4/4.8] rounded-[1.5rem] overflow-hidden bg-[#03045E]">
          {/* Specular Ocean Sheen Overlay (Desktop fine pointer only) */}
          {isFinePointer && !prefersReduced && (
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{ background: sheenBg }}
              aria-hidden="true"
            />
          )}

          {/* Instant LCP Human Portrait Layer (Default Focus — Face Trust Psychology) */}
          <motion.div
            initial={false}
            animate={{
              opacity: mode === "portrait" ? 1 : 0,
              scale: mode === "portrait" ? 1 : 1.04,
            }}
            transition={{ duration: prefersReduced ? 0.1 : 0.45, ease: SILK_EASE }}
            className="absolute inset-0"
            aria-hidden={mode !== "portrait"}
          >
            <img
              src="/images/optimized/portrait-suit.webp"
              alt="Zahid Hasan Tonmoy — AI Engineer and Full-Stack Developer"
              width={640}
              height={768}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>

          {/* On-Demand 8-Second Dhaka Night Ambient Reel Layer */}
          <motion.div
            initial={false}
            animate={{
              opacity: mode === "reel" ? 1 : 0,
              scale: mode === "reel" ? 1 : 1.04,
            }}
            transition={{ duration: prefersReduced ? 0.1 : 0.45, ease: SILK_EASE }}
            className={`absolute inset-0 ${mode === "reel" ? "pointer-events-auto" : "pointer-events-none"}`}
            aria-hidden={mode !== "reel"}
          >
            <img
              src="/images/optimized/hero-poster.webp"
              alt="Dhaka night skyline ambient reel preview"
              width={640}
              height={768}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            {videoActivated && (
              <video
                ref={videoRef}
                poster="/images/optimized/hero-poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/videos/hero-dhaka-night.mp4" type="video/mp4" />
              </video>
            )}
          </motion.div>

          {/* Subtle Bottom Ocean Readability Scrim */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#03045E]/90 via-[#03045E]/15 to-[#03045E]/25 pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Top Bar — Location Tag + Portrait ⇄ 8s Reel Segmented Switcher */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-30">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#03045E]/80 backdrop-blur-md border border-[#90E0EF]/30 text-[11px] font-mono text-[#CAF0F8] whitespace-nowrap">
              <MapPinIcon className="w-3.5 h-3.5 text-[#00B4D8] flex-shrink-0" aria-hidden="true" />
              <span>Dhaka, BD</span>
            </span>

            {/* Spring Segmented Mode Switcher */}
            <div
              role="group"
              aria-label="Hero showcase view"
              className="inline-flex items-center p-1 rounded-full bg-[#03045E]/82 backdrop-blur-md border border-[#90E0EF]/35"
            >
              {(
                [
                  { id: "portrait", label: "Photo", icon: PhotoIcon },
                  { id: "reel", label: "8s Reel", icon: FilmIcon },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleModeChange(id)}
                    onMouseEnter={() => playHover()}
                    aria-pressed={active}
                    className={`relative inline-flex items-center gap-1.5 min-h-[34px] px-2.5 sm:px-3 rounded-full text-[11px] font-semibold transition-colors focus-ring cursor-pointer whitespace-nowrap ${
                      active ? "text-[#03045E]" : "text-[#CAF0F8] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroStageMode"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#00B4D8]"
                      />
                    )}
                    <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Floating Play/Pause Control (Only visible in 8s Reel mode) */}
          <AnimatePresence>
            {mode === "reel" && (
              <motion.button
                type="button"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.2, ease: SILK_EASE }}
                onClick={togglePlayPause}
                aria-label={isPlaying ? "Pause 8-second Dhaka reel" : "Play 8-second Dhaka reel"}
                className="absolute right-3 bottom-20 z-30 w-11 h-11 rounded-full bg-[#03045E]/85 backdrop-blur-md border border-[#90E0EF]/40 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center shadow-ocean-sm transition-colors focus-ring cursor-pointer"
              >
                {isPlaying ? (
                  <PauseIcon className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
                )}
              </motion.button>
            )}
          </AnimatePresence>

          {/* Bottom Clean Glass Identity Bar (High Contrast in Both Modes) */}
          <div className="absolute bottom-3 inset-x-3 z-30 rounded-2xl bg-[#03045E]/86 backdrop-blur-xl border border-[#90E0EF]/30 px-3.5 py-3 flex items-center justify-between gap-3 text-white">
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-white truncate">
                AI Engineer &amp; Full-Stack Dev
              </p>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#90E0EF] mt-0.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8] ocean-pulse-beat flex-shrink-0" />
                <span>Next.js · Python · AI Agents</span>
              </p>
            </div>

            <span className="px-2.5 py-1 rounded-lg bg-[#00B4D8]/20 border border-[#00B4D8]/45 text-[10px] font-mono font-bold uppercase tracking-wider text-[#CAF0F8] whitespace-nowrap flex-shrink-0">
              {mode === "portrait" ? "Live" : isPlaying ? "8s Loop" : "Paused"}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
