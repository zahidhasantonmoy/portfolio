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
      className="ocean-card rounded-3xl overflow-hidden relative flex-1 min-h-[210px] bg-[#03045E]"
    >
      <div className="relative aspect-[16/10] w-full h-full min-h-[220px] overflow-hidden bg-[#03045E]">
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

        <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/90 via-[#03045E]/25 to-[#03045E]/40 pointer-events-none" />

        {/* Top Ocean Glass Controls */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#03045E]/78 backdrop-blur-md border border-[#90E0EF]/35 font-mono text-[10px] uppercase tracking-wider text-[#CAF0F8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00B4D8] ocean-pulse-beat" />
            00:08 · Intro Reel
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute introduction video" : "Mute introduction video"}
              className="w-9 h-9 rounded-full bg-[#03045E]/78 backdrop-blur-md border border-[#90E0EF]/35 text-[#CAF0F8] hover:bg-[#00B4D8] hover:text-[#03045E] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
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
              className="w-9 h-9 rounded-full bg-[#00B4D8] text-[#03045E] hover:bg-[#CAF0F8] inline-flex items-center justify-center transition-colors focus-ring cursor-pointer"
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
          <p className="font-mono text-[11px] text-[#90E0EF] mt-0.5">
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
