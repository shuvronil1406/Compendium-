"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useMotionPreference } from "@/components/providers/AppProviders";

export function CustomCursor() {
  const { reduceMotion } = useMotionPreference();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });

    let currentLabel: string | null = null;

    const onPointerMove = (event: PointerEvent) => {
      setVisible(true);
      xTo(event.clientX);
      yTo(event.clientY);

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]",
      );
      const nextLabel = target?.dataset.cursor ?? null;
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      setVisible(false);
      currentLabel = null;
      setLabel(null);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[85] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 160ms ease",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: label ? "3.4rem" : "0.625rem",
          height: label ? "3.4rem" : "0.625rem",
          backgroundColor: label ? "var(--ink)" : "var(--moss)",
          borderColor: label ? "var(--ink)" : "transparent",
          color: "var(--paper)",
        }}
      >
        {label ? (
          <span className="mono text-[0.5625rem] font-medium uppercase tracking-[0.08em]">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
