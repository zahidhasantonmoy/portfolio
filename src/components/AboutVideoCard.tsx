"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";

export default function AboutVideoCard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoActivated, setVideoActivated] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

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

    if (!isDesktop || reducedQuery.matches || saveData) {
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

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  const togglePlay = () => {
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
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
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

  return (
    <div
      ref={containerRef}
      className="rounded-3xl p-1.5 bg-[var(--bg-surface)] border border-[var(--border)] shadow-editorial-md flex-1"
    >
      <div className="relative aspect-[16/10] w-full h-full min-h-[220px] rounded-[1.25rem] overflow-hidden bg-[#111827]">
        <img
          src="/images/optimized/intro-poster.webp"
          alt="Zahid Hasan Tonmoy video introduction preview"
          width={640}
          height={360}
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

        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0E14]/90 via-[#0C0E14]/25 to-[#0C0E14]/40 pointer-events-none" />

        {/* Top Obsidian Glass Controls (Standard Tailwind /80 opacity + 44px touch targets) */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0C0E14]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-[#FAF9F6]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] ocean-pulse-beat" />
            00:08 · Intro Reel
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute introduction video" : "Mute introduction video"}
              className="w-10 h-10 rounded-full bg-[#0C0E14]/80 backdrop-blur-md border border-white/15 text-[#FAF9F6] hover:bg-[#38BDF8] hover:text-[#0C0E14] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
            >
              {isMuted ? (
                <SpeakerXMarkIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <SpeakerWaveIcon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause introduction video" : "Play introduction video"}
              className="w-10 h-10 rounded-full bg-[#FAF9F6] text-[#0C0E14] hover:bg-[#38BDF8] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-3.5 inset-x-4 z-10">
          <p className="font-display font-bold text-white text-sm sm:text-base">
            Watch Personal Intro
          </p>
          <p className="font-mono text-[11px] text-[#7DD3FC] mt-0.5">
            {isPlaying
              ? isMuted
                ? "Looping silently · tap speaker for audio"
                : "Playing with audio"
              : "Quick hello & engineering overview"}
          </p>
        </div>
      </div>
    </div>
  );
}
