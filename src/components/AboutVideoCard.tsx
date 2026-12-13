"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export default function AboutVideoCard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReduced = useReducedMotion();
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
    <motion.div
      ref={containerRef}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: SILK_EASE }}
      className="group rounded-[1.85rem] p-2 bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-editorial-md hover:shadow-editorial-lg transition-shadow"
    >
      <div className="relative aspect-[16/10] w-full rounded-[1.4rem] overflow-hidden bg-[#111827]">
        <img
          src="/images/optimized/intro-poster.webp"
          alt="Zahid Hasan Tonmoy intro reel"
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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

        {/* Whisper-Light Corner Scrim Only — Pure Unobstructed Video */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C0E14]/55 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Minimal Bottom-Right Icon Controls (Zero Text Clutter!) */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 z-10">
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
        </div>
      </div>
    </motion.div>
  );
}
