"use client";

import React, { useEffect, useRef, useState } from "react";
import { PlayIcon, PauseIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function HeroMediaStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Desktop-only deferred 8-second loop after LCP; live reduced-motion + Save-Data checks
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

    let timer: number | undefined;
    if (isDesktop && !reducedQuery.matches && !saveData) {
      timer = window.setTimeout(() => setVideoActivated(true), 850);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  // Auto-pause when scrolled offscreen to preserve GPU/battery
  useEffect(() => {
    if (!videoActivated || !stageRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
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
  }, [videoActivated]);

  const toggleVideo = () => {
    if (!videoActivated) {
      setVideoActivated(true);
      window.setTimeout(() => {
        videoRef.current
          ?.play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }, 60);
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div ref={stageRef} className="relative mx-auto max-w-md lg:max-w-none">
      {/* Ambient Cyan Halo behind glass frame */}
      <div
        className="absolute -inset-2 rounded-[2.25rem] opacity-40 blur-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(34,211,238,0.45), transparent 65%)",
        }}
        aria-hidden="true"
      />

      {/* Outer Obsidian Navy & Cyan Glassmorphism Bezel */}
      <div className="relative rounded-[2rem] p-2.5 sm:p-3 cinema-glass">
        {/* Compact 16:10 on Mobile, Editorial 4:5 on Desktop */}
        <div className="relative aspect-[16/10] sm:aspect-[4/5] rounded-[1.4rem] overflow-hidden bg-[#030712]">
          {/* Instant LCP Poster Image */}
          <img
            src="/images/optimized/hero-poster.webp"
            alt="Dhaka night skyline ambience"
            width={640}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />

          {/* Seamless 8-Second Looping Video */}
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

          {/* Feathered Dark Navy Edge Vignette for Seamless Blend */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,7,18,0.52) 0%, rgba(3,7,18,0.06) 35%, rgba(3,7,18,0.22) 65%, rgba(3,7,18,0.92) 100%)",
            }}
          />

          {/* Top Cyan Glass HUD */}
          <div className="absolute top-3.5 inset-x-3.5 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full cinema-glass-soft text-[11px] font-mono text-cyan-100">
              <MapPinIcon className="w-3.5 h-3.5 text-[#22d3ee]" aria-hidden="true" />
              <span>DHAKA · 23.81°N</span>
            </span>

            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? "Pause ambient video" : "Play 8-second ambient video"}
              className="w-11 h-11 rounded-full cinema-glass text-[#22d3ee] hover:bg-[#22d3ee] hover:text-[#030712] inline-flex items-center justify-center transition-colors duration-200 focus-ring cursor-pointer"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Bottom Floating Obsidian & Cyan Glass Identity Card */}
          <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-4 sm:inset-x-4 rounded-2xl cinema-glass p-3 sm:p-4 flex items-center gap-3.5 text-white z-10">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border-2 border-[#22d3ee]/80 flex-shrink-0 bg-[#030712] shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]">
              <img
                src="/images/optimized/portrait-suit.webp"
                alt="Zahid Hasan Tonmoy portrait"
                width={112}
                height={112}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold text-sm sm:text-base text-white truncate">
                  Zahid Hasan Tonmoy
                </p>
                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-[#22d3ee] px-2 py-0.5 rounded-md bg-[#22d3ee]/10 border border-[#22d3ee]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] motion-pulse-beat" />
                  {isPlaying ? "LOOP" : "READY"}
                </span>
              </div>
              <p className="text-xs text-cyan-200/90 truncate mt-0.5">
                AI Engineer &amp; Full-Stack Developer
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                {["Next.js", "AI Agents", "PostgreSQL"].map((chip) => (
                  <span
                    key={chip}
                    className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.06] text-slate-200 border border-white/10"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
