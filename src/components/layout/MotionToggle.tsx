"use client";

import { useMotionPreference } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

export function MotionToggle({ compact = false }: { compact?: boolean }) {
  const { reduceMotion, toggleMotion } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-pressed={reduceMotion}
      aria-label={`Reduce motion: ${reduceMotion ? "on" : "off"}`}
      title={`Reduce motion: ${reduceMotion ? "on" : "off"}`}
      className={cn(
        "inline-flex h-11 items-center gap-2 border border-rule px-3 text-xs font-medium text-muted transition-colors hover:border-rule-strong hover:bg-wash hover:text-ink",
        compact && "px-2",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          reduceMotion ? "bg-moss" : "bg-contour/60",
        )}
      />
      <span className={compact ? "sr-only" : "hidden sm:inline"}>
        Reduce motion
      </span>
      <span className={compact ? "inline" : "sm:hidden"}>Motion</span>
      <span className="mono text-[0.625rem] text-ink">
        {reduceMotion ? "ON" : "OFF"}
      </span>
    </button>
  );
}
