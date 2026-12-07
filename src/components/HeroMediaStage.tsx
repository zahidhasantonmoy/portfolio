"use client";

import React, { useEffect, useRef, useState } from "react";
import { PlayIcon, PauseIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function HeroMediaStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Desktop-only deferred ambient video loading after LCP/hydration
  // Respects prefers-reduced-motion, Save-Data, and pauses offscreen
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const saveData = Boolean(navConn?.saveData) || navConn?.effectiveType === "2g";

    if (!isDesktop || prefersReducedMotion || saveData) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) {
        setVideoActivated(true);
      }
    }, 900);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  // Auto-pause video whenever Hero leaves viewport to save CPU/battery
  useEffect(() => {
    if (!videoActivated || !stageRef.current) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          videoRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          videoRef.current.pause();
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
      setTimeout(() => {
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
      {/* Outer Frosted Ocean Frame */}
      <div className="relative rounded-[2rem] p-2.5 sm:p-3 bg-gradient-to-br from-[#CAF0F8] via-[#90E0EF]/60 to-[#0077B6]/30 dark:from-[#0077B6]/40 dark:via-[#03045E] dark:to-[#00B4D8]/30 border border-[var(--border-strong)] shadow-ocean-lg">
        {/* Compact 16:10 on Mobile, Editorial 4:5 on Desktop */}
        <div className="relative aspect-[16/10] sm:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-[#03045E]">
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

          {/* Deferred Ambient Video Overlay (only attached when activated) */}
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

          <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/90 via-[#03045E]/20 to-transparent pointer-events-none" />

          {/* Top Telemetry Row */}
          <div className="absolute top-3.5 inset-x-3.5 sm:top-4 sm:inset-x-4 flex items-center justify-between gap-2 z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#03045E]/75 backdrop-blur-md border border-[#90E0EF]/35 text-[11px] font-mono text-[#CAF0F8]">
              <MapPinIcon className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              DHAKA · 23.81°N
            </span>
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? "Pause ambient video" : "Play ambient Dhaka video"}
              className="w-9 h-9 rounded-full bg-[#03045E]/75 backdrop-blur-md border border-[#90E0EF]/35 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center transition-colors focus-ring"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PlayIcon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Bottom Floating Portrait Identity Card */}
          <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-4 sm:inset-x-4 rounded-2xl bg-[#03045E]/84 backdrop-blur-xl border border-[#90E0EF]/30 p-3 sm:p-3.5 flex items-center gap-3 text-white z-10">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border-2 border-[#00B4D8] flex-shrink-0 bg-[#07103B]">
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
              <p className="font-display font-bold text-sm sm:text-base text-white truncate">
                Zahid Hasan Tonmoy
              </p>
              <p className="text-xs text-[#90E0EF] truncate">
                Full-Stack Architect &amp; AI Builder
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00B4D8]" />
                <span className="font-mono text-[10px] text-[#CAF0F8]/85 uppercase tracking-wider">
                  Shipping Production Apps
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
