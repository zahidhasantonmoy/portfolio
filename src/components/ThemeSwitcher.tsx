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
        className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-primary)] transition-all duration-200 focus-ring active:scale-95 cursor-pointer"
      aria-label={isDark ? "Switch to Arctic Light Mode" : "Switch to Abyssal Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDark ? (
        <SunIcon className="w-5 h-5 text-[#90E0EF]" aria-hidden="true" />
      ) : (
        <MoonIcon className="w-5 h-5 text-[#03045E]" aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
