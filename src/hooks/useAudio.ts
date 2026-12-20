"use client";
import { useCallback } from "react";

// Quiet no-op hook retained to avoid breaking imports (including Navbar).
export const useAudio = () => {
  const noop = useCallback(() => {}, []);

  return {
    playClick: noop,
    playHover: noop,
    playSuccess: noop,
    playSwoosh: noop,
  };
};
