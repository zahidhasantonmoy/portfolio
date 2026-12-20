"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function AmbientBlobs() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        animate={{
          x: [0, 36, -18, 0],
          y: [0, 24, -16, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full blur-[90px] opacity-[0.11] dark:opacity-[0.10]"
        style={{
          background: "radial-gradient(circle, #0077B6 0%, #38BDF8 55%, transparent 75%)",
        }}
      />
      <motion.div
        animate={{
          x: [0, -32, 22, 0],
          y: [0, -28, 18, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[42%] -right-28 w-[380px] h-[380px] rounded-full blur-[95px] opacity-[0.09] dark:opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, #00B4D8 0%, #0077B6 55%, transparent 75%)",
        }}
      />
      <motion.div
        animate={{
          x: [0, 24, -20, 0],
          y: [0, -18, 22, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-32 left-[28%] w-[360px] h-[360px] rounded-full blur-[95px] opacity-[0.08] dark:opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #0077B6 0%, #90E0EF 50%, transparent 75%)",
        }}
      />
    </div>
  );
}
