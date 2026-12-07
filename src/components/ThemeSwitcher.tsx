"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="w-10 h-10 rounded-xl border border-[#22d3ee]/25 bg-white/[0.06]"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#22d3ee]/30 bg-white/[0.06] text-[#22d3ee] hover:border-[#22d3ee] hover:bg-[#22d3ee]/15 transition-all duration-200 focus-ring active:scale-95 cursor-pointer"
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDark ? (
        <SunIcon className="w-5 h-5 text-[#22d3ee]" aria-hidden="true" />
      ) : (
        <MoonIcon className="w-5 h-5 text-[#67e8f9]" aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
