"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/AppProviders";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="group inline-flex size-11 items-center justify-center border border-rule text-ink transition-colors hover:border-rule-strong hover:bg-wash"
    >
      <Sun
        aria-hidden="true"
        className="theme-sun size-[1.05rem] transition-transform duration-300 group-hover:rotate-12"
        strokeWidth={1.5}
      />
      <Moon
        aria-hidden="true"
        className="theme-moon size-[1.05rem] transition-transform duration-300 group-hover:-rotate-12"
        strokeWidth={1.5}
      />
    </button>
  );
}
