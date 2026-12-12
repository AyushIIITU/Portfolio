"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/** A half-filled disc that flips the page between light and dark. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-150 active:scale-[0.94]"
    >
      <svg
        viewBox="0 0 20 20"
        className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] dark:rotate-180"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 1.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
