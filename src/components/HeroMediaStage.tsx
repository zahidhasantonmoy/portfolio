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
  const [isHovered, setIsHovered] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Subtle Tier-1 Desktop 3D magnetic tilt + specular light glint
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(30);

  const rotateX = useSpring(rawY, { stiffness: 210, damping: 24 });
  const rotateY = useSpring(rawX, { stiffness: 210, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.28), transparent 64%)`;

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
      initial={prefersReduced ? false : { opacity: 0.01, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.1, ease: SILK_EASE }}
      className="relative mx-auto max-w-[320px] sm:max-w-[350px] lg:max-w-[365px] lg:ml-auto lg:mr-2 py-4 px-3"
      style={{ perspective: 1100 }}
    >
      {/* 4 Architectural Corner Registration Brackets (Luxury Editorial Craft) */}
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

      {/* Offset Counter-Rotating Architectural Backing Card */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : isHovered
              ? { rotate: -4, x: -7, y: 7 }
              : { rotate: -2.5, x: -2, y: 2 }
        }
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
        className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-[#ECE9E0] via-[#EFF6FA] to-[#0077B6]/25 dark:from-[#1B2030] dark:via-[#141824] dark:to-[#38BDF8]/25 border border-[var(--border-strong)] pointer-events-none"
      />

      {/* Main Sculpted Frame with Slow Rotating Cobalt Rim Glow */}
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
        {/* Rotating Cobalt Conic Rim Light (Matches Navbar ZHT Orbital Crest!) */}
        <div
          aria-hidden="true"
          className="absolute -inset-[40%] brand-orbit-spin opacity-65 dark:opacity-80 pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #0077B6 70deg, #38BDF8 120deg, transparent 185deg, transparent 360deg)",
          }}
        />

        {/* Inner Matte Paper Bezel */}
        <div className="relative rounded-[calc(2rem-2px)] p-2 bg-[var(--bg-surface)]">
          <div className="relative aspect-[4/4.4] rounded-[1.5rem] overflow-hidden bg-[#111827]">
            {/* Specular Cursor Glint (Desktop fine pointer only) */}
            {isFinePointer && !prefersReduced && (
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300"
                style={{ background: sheenBg, opacity: isHovered ? 1 : 0 }}
                aria-hidden="true"
              />
            )}

            {/* Crisp Full-Bleed Portrait Layer (Instant LCP) */}
            <motion.div
              initial={false}
              animate={{
                scale: isHovered && mode === "portrait" && !prefersReduced ? 1.04 : 1,
              }}
              transition={{ duration: 0.6, ease: SILK_EASE }}
              className="absolute inset-0"
              aria-hidden={mode !== "portrait"}
            >
              <img
                src="/images/optimized/portrait-suit.webp"
                alt="Zahid Hasan Tonmoy portrait"
                width={640}
                height={704}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </motion.div>

            {/* Cinematic Clip-Path Curtain Reveal for 8-Second Dhaka Night Reel */}
            <motion.div
              initial={false}
              animate={
                prefersReduced
                  ? { opacity: mode === "reel" ? 1 : 0 }
                  : {
                      clipPath:
                        mode === "reel"
                          ? "inset(0% 0% 0% 0% round 0px)"
                          : "inset(100% 0% 0% 0% round 0px)",
                      opacity: mode === "reel" ? 1 : 0.4,
                    }
              }
              transition={{ duration: prefersReduced ? 0.15 : 0.55, ease: SILK_EASE }}
              className={`absolute inset-0 z-10 ${
                mode === "reel" ? "pointer-events-auto" : "pointer-events-none"
              }`}
              aria-hidden={mode !== "reel"}
            >
              <img
                src="/images/optimized/hero-poster.webp"
                alt="Dhaka night skyline ambient reel"
                width={640}
                height={704}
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

            {/* Feather-Light Bottom Vignette ONLY behind corner control */}
            <div
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C0E14]/55 to-transparent pointer-events-none z-20"
              aria-hidden="true"
            />

            {/* Minimal Bottom Corner Controls */}
            <div className="absolute bottom-3 right-3 left-3 z-30 flex items-center justify-between gap-2">
              <div>
                <AnimatePresence>
                  {mode === "reel" && (
                    <motion.button
                      type="button"
                      initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.2, ease: SILK_EASE }}
                      onClick={togglePlayPause}
                      aria-label={isPlaying ? "Pause 8-second reel" : "Play 8-second reel"}
                      className="w-10 h-10 rounded-full bg-[#0C0E14]/75 backdrop-blur-md border border-white/20 text-white hover:bg-[#38BDF8] hover:text-[#0C0E14] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
                    >
                      {isPlaying ? (
                        <PauseIcon className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
                      )}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              <div
                role="group"
                aria-label="Hero media view"
                className="inline-flex items-center p-1 rounded-full bg-[#0C0E14]/75 backdrop-blur-md border border-white/20 shadow-lg"
              >
                {(
                  [
                    { id: "portrait", label: "Photo", icon: PhotoIcon },
                    { id: "reel", label: "Reel", icon: FilmIcon },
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
                      className={`relative inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-full text-[11px] font-semibold transition-colors focus-ring cursor-pointer whitespace-nowrap ${
                        active ? "text-[#0C0E14]" : "text-white/85 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroStageMode"
                          transition={{ type: "spring", stiffness: 420, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#FAF9F6]"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
