"use client";

import React, { useEffect, useRef, useState } from "react";
import { PlayIcon, PauseIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function HeroMediaStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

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
      timer = window.setTimeout(() => setVideoActivated(true), 900);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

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
      {/* Frosted Coolors Ocean Frame (#CAF0F8 -> #90E0EF -> #0077B6) */}
      <div className="relative rounded-[2rem] p-2.5 sm:p-3 bg-gradient-to-br from-[#CAF0F8] via-[#90E0EF]/60 to-[#0077B6]/30 dark:from-[#0077B6]/40 dark:via-[#03045E] dark:to-[#00B4D8]/30 border border-[var(--border-strong)] shadow-ocean-lg">
        <div className="relative aspect-[16/10] sm:aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-[#03045E]">
          {/* Instant LCP WebP Poster */}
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

          {/* Deferred 8-Second Looping Video */}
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#03045E]/78 backdrop-blur-md border border-[#90E0EF]/35 text-[11px] font-mono text-[#CAF0F8]">
              <MapPinIcon className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
              DHAKA · 23.81°N
            </span>
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={isPlaying ? "Pause ambient video" : "Play ambient video"}
              className="w-10 h-10 rounded-full bg-[#03045E]/78 backdrop-blur-md border border-[#90E0EF]/35 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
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
                AI Engineer &amp; Full-Stack Developer
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00B4D8] ocean-pulse-beat" />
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
