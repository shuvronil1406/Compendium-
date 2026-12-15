"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

/**
 * The hero signature: Alqaisumah outlined to an SVG path at build time and
 * used as a CSS mask (never shipped as a web font). After the Welcome card it
 * writes left-to-right with a travelling nib, then draws the swash underline.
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
      const pen = scope.current.querySelector<HTMLElement>("[data-signature-pen]");
      const tagline = scope.current.querySelector<HTMLElement>(
        "[data-signature-tagline]",
      );
      if (!art || !swash) return;

      let played = false;

      const hide = () => {
        gsap.set(art, { clipPath: "inset(0 100% 0 0)" });
        gsap.set(swash, { strokeDashoffset: 1 });
        if (pen) gsap.set(pen, { autoAlpha: 0 });
        if (tagline) gsap.set(tagline, { clipPath: "inset(0 100% 0 0)" });
      };

      const run = () => {
        if (played) return;
        played = true;

        const timeline = gsap.timeline();
        if (pen) {
          timeline.set(pen, { autoAlpha: 1 }, 0);
          timeline.fromTo(
            pen,
            { left: "0%" },
            { left: "100%", duration: 2.4, ease: "power1.inOut" },
            0,
          );
          timeline.to(pen, { autoAlpha: 0, duration: 0.25 }, 2.2);
        }
        timeline.to(
          art,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 2.4,
            ease: "power1.inOut",
            clearProps: "clipPath",
          },
          0,
        );
        timeline.to(
          swash,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "strokeDashoffset",
          },
          1.7,
        );
        if (tagline) {
          timeline.to(
            tagline,
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.0,
              ease: "power2.inOut",
              clearProps: "clipPath",
            },
            1.9,
          );
        }
      };

      if (document.documentElement.classList.contains("boot-revealed")) {
        hide();
        run();
        return;
      }

      hide();
      window.addEventListener("boot:reveal", run);
      return () => window.removeEventListener("boot:reveal", run);
    },
    { dependencies: [reduceMotion], scope },
  );

  return (
    <div ref={scope} className={cn("relative select-none", className)}>
      <div className="relative">
        <span
          data-signature-art=""
          aria-hidden="true"
          className="type-art signature-art text-ink"
        />
        <span className="sr-only">Shuvronil</span>
        <span
          data-signature-pen=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[16%] z-10 size-2 -translate-x-1/2 rounded-full bg-signal opacity-0"
        />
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

      <span
        data-signature-tagline=""
        aria-hidden="true"
        className="type-art signature-tagline-art mt-3 ml-auto w-[78%] text-ink/75"
      />
      <span className="sr-only">Building myself Brick by Brick</span>
    </div>
  );
}
