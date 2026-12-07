"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";

/**
 * Seamless 8-second looping About video card blended into Obsidian Navy (#030712)
 * with Cyan (#22d3ee) glassmorphism HUD controls.
 * - Desktop: auto-loops muted when in view, auto-pauses offscreen, live reduced-motion respect.
 * - Mobile / Save-Data / Reduced-Motion: renders crisp 20.7 KB WebP poster + tap-to-play.
 */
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
      className="relative rounded-3xl p-2 cinema-glass overflow-hidden bg-[#030712]"
    >
      <div className="relative aspect-[16/10] rounded-[1.25rem] overflow-hidden bg-[#030712]">
        {/* Crisp WebP Poster Fallback */}
        <img
          src="/images/optimized/intro-poster.webp"
          alt="Zahid Hasan Tonmoy personal engineering introduction"
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />

        {/* Seamless 8-Second Looping Intro Video */}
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

        {/* Seamless Obsidian Navy Edge Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(3,7,18,0.48) 0%, rgba(3,7,18,0.08) 42%, rgba(3,7,18,0.88) 100%)",
          }}
        />

        {/* Top Telemetry Pill */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full cinema-glass-soft font-mono text-[10px] uppercase tracking-wider text-cyan-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] motion-pulse-beat" />
            <span>00:08 · Intro Reel</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute introduction video" : "Mute introduction video"}
              className="w-10 h-10 rounded-full cinema-glass text-cyan-100 hover:text-[#030712] hover:bg-[#22d3ee] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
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
              className="w-10 h-10 rounded-full cinema-glass text-[#22d3ee] hover:text-[#030712] hover:bg-[#22d3ee] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
            >
              {isPlaying ? (
                <PauseIcon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <PlayIcon className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Glass Caption */}
        <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-3 z-10">
          <div>
            <p className="font-display font-bold text-white text-sm sm:text-base leading-tight">
              Meet the Engineer Behind the Code
            </p>
            <p className="font-mono text-[11px] text-cyan-200/85 mt-0.5">
              {isPlaying
                ? isMuted
                  ? "Looping silently · tap speaker for audio"
                  : "Playing with audio"
                : "Tap play for quick 8s intro"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
