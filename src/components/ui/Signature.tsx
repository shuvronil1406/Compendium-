"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

/**
 * The hero signature: Alqaisumah outlined to an SVG path at build time and
 * used as a CSS mask (never shipped as a web font). It writes itself with a
 * left-to-right clip reveal, then a swash underline draws underneath.
 */
export function Signature({ className }: { className?: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (reduceMotion || !scope.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      const art = scope.current.querySelector<HTMLElement>("[data-signature-art]");
      const swash = scope.current.querySelector<SVGPathElement>("[data-signature-swash]");
      if (!art || !swash) return;

      const timeline = gsap.timeline({ delay: 0.12 });
      timeline.fromTo(
        art,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.15,
          ease: "power2.inOut",
          clearProps: "clipPath",
        },
      );
      timeline.fromTo(
        swash,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "strokeDashoffset",
        },
        "-=0.18",
      );
    },
    { dependencies: [reduceMotion], scope },
  );

  return (
    <div ref={scope} className={cn("relative select-none", className)}>
      <span
        data-signature-art=""
        aria-hidden="true"
        className="type-art signature-art text-ink"
      />
      <span className="sr-only">Shuvronil</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 640 54"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.16em] w-full overflow-visible text-signal"
      >
        <path
          data-signature-swash=""
          d="M6 34 C 108 16, 212 46, 318 28 C 416 12, 520 38, 634 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
