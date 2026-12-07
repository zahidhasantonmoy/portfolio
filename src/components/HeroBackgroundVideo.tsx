"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Full-bleed atmospheric 8-second looping Hero background video blended seamlessly
 * into Obsidian Navy (#030712). Defers attachment until after LCP on desktop,
 * honors prefers-reduced-motion live changes & Save-Data, and pauses offscreen.
 */
export default function HeroBackgroundVideo() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mountedVideo, setMountedVideo] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navConn = (
      navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    const saveData = Boolean(navConn?.saveData) || navConn?.effectiveType === "2g";

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches && videoRef.current) {
        videoRef.current.pause();
      }
    };
    reducedQuery.addEventListener?.("change", handleMotionChange);

    let timer: number | undefined;
    if (desktopQuery.matches && !reducedQuery.matches && !saveData) {
      timer = window.setTimeout(() => setMountedVideo(true), 750);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
      reducedQuery.removeEventListener?.("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!mountedVideo || !wrapperRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const vid = videoRef.current;
        if (!vid) return;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [mountedVideo]);

  return (
    <div
      ref={wrapperRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Instant blurred poster base (14 KB WebP) */}
      <img
        src="/images/optimized/hero-poster.webp"
        alt=""
        width={640}
        height={800}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover opacity-30 scale-105 blur-[2px]"
      />

      {/* Deferred 8-second looping Dhaka night video seamlessly faded into #030712 */}
      {mountedVideo && (
        <video
          ref={videoRef}
          poster="/images/optimized/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
        >
          <source src="/videos/hero-dhaka-night.mp4" type="video/mp4" />
        </video>
      )}

      {/* Multi-layer Obsidian Navy (#030712) & Cyan (#22d3ee) atmospheric blend veils */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(3,7,18,0.96) 0%, rgba(3,7,18,0.84) 48%, rgba(3,7,18,0.58) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(3,7,18,0.85) 0%, rgba(3,7,18,0.12) 32%, rgba(3,7,18,0.35) 75%, #030712 100%)",
        }}
      />
      <div
        className="absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full blur-[120px] opacity-25"
        style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[480px] h-[360px] rounded-full blur-[120px] opacity-20"
        style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)" }}
      />
    </div>
  );
}
