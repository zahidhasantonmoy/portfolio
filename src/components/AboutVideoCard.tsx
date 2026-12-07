"use client";

import React, { useState } from "react";
import { PlayCircleIcon } from "@heroicons/react/24/outline";

export default function AboutVideoCard() {
  const [showIntroVideo, setShowIntroVideo] = useState(false);

  return (
    <div className="ocean-card rounded-3xl overflow-hidden relative flex-1 min-h-[210px] bg-[#03045E]">
      {showIntroVideo ? (
        <video
          poster="/images/optimized/intro-poster.webp"
          controls
          autoPlay
          playsInline
          preload="none"
          className="w-full h-full object-cover min-h-[220px]"
        >
          <source src="/videos/intro.mp4" type="video/mp4" />
        </video>
      ) : (
        <button
          type="button"
          onClick={() => setShowIntroVideo(true)}
          className="w-full h-full min-h-[220px] relative group text-left block focus-ring"
          aria-label="Play 8-second personal video introduction"
        >
          <img
            src="/images/optimized/intro-poster.webp"
            alt="Zahid Hasan Tonmoy video introduction preview"
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03045E]/90 via-[#03045E]/40 to-[#0077B6]/20" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <span className="w-14 h-14 rounded-full bg-[#00B4D8] text-[#03045E] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform mb-3">
              <PlayCircleIcon className="w-8 h-8" aria-hidden="true" />
            </span>
            <p className="font-display font-bold text-white text-base sm:text-lg">
              Watch Personal Intro
            </p>
            <p className="font-mono text-xs text-[#90E0EF] mt-1">
              Quick hello &amp; engineering overview
            </p>
          </div>
        </button>
      )}
    </div>
  );
}
