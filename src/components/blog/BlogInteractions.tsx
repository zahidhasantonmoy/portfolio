"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiEye } from "react-icons/fi";
import { PiHandsClappingFill } from "react-icons/pi";

interface BlogInteractionsProps {
  slug: string;
  initialLikes?: number;
  initialViews?: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  icon: string;
}

export default function BlogInteractions({
  slug,
  initialLikes = 0,
  initialViews = 0,
}: BlogInteractionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [views, setViews] = useState(initialViews);
  const [userClaps, setUserClaps] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const pendingClapsRef = useRef(0);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetch(`/api/blog/${slug}/stats`)
      .then((res) => res.json())
      .then((data) => {
        if (data.views !== undefined) setViews(data.views);
        if (data.likes !== undefined) setLikes(data.likes);
      })
      .catch(() => {});

    const viewedKey = `viewed_post_${slug}`;
    if (!sessionStorage.getItem(viewedKey)) {
      sessionStorage.setItem(viewedKey, "1");
      fetch(`/api/blog/${slug}/view`, { method: "POST" })
        .then((res) => res.json())
        .then((data) => {
          if (data.views) setViews(data.views);
        })
        .catch(() => {});
    }

    const storedClaps = localStorage.getItem(`claps_${slug}`);
    if (storedClaps) {
      setUserClaps(parseInt(storedClaps, 10));
    }
  }, [slug]);

  const handleClap = () => {
    if (userClaps >= 20) return;

    const newClapCount = userClaps + 1;
    setUserClaps(newClapCount);
    setLikes((prev) => prev + 1);
    localStorage.setItem(`claps_${slug}`, String(newClapCount));

    const newParticle: Particle = {
      id: Date.now() + Math.random(),
      x: (Math.random() - 0.5) * 44,
      y: -45 - Math.random() * 25,
      icon: ["👏", "✨", "⚡"][Math.floor(Math.random() * 3)],
    };
    setParticles((prev) => [...prev.slice(-8), newParticle]);

    pendingClapsRef.current += 1;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      const countToSend = pendingClapsRef.current;
      pendingClapsRef.current = 0;
      fetch(`/api/blog/${slug}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count: countToSend }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.likes) setLikes(data.likes);
        })
        .catch(() => {});
    }, 600);
  };

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Views Badge */}
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border)] font-mono text-xs text-[var(--text-secondary)]"
        style={{ background: "var(--bg-surface)" }}
      >
        <FiEye className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
        <span>{views.toLocaleString()} views</span>
      </div>

      {/* Applaud / Like Button */}
      <div className="relative">
        <button
          type="button"
          onClick={handleClap}
          style={{
            background: userClaps > 0 ? "var(--accent-soft)" : "var(--bg-surface)",
          }}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all border cursor-pointer active:scale-95 focus-ring ${
            userClaps > 0
              ? "border-[var(--accent-primary)]/40 text-[var(--accent-primary)]"
              : "border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          }`}
          aria-label="Applaud this post"
        >
          <PiHandsClappingFill
            className={`text-base transition-transform ${
              userClaps > 0 ? "text-[var(--accent-primary)] scale-110" : "text-[var(--text-secondary)]"
            }`}
          />
          <span>{likes.toLocaleString()}</span>
          {userClaps > 0 && (
            <span className="text-[10px] bg-[var(--accent-primary)] text-[var(--accent-on-primary)] rounded-md px-1.5 py-0.5 font-bold">
              +{userClaps}
            </span>
          )}
        </button>

        {/* Floating particles */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <AnimatePresence>
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, scale: 0.8, x: 0, y: 0 }}
                animate={{ opacity: 0, scale: 1.3, x: p.x, y: p.y }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="absolute text-base font-bold"
              >
                {p.icon}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
