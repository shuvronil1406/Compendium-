"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";

/**
 * Reveals its children bottom-to-top once the boot intro's Welcome card has
 * finished. Falls back to immediately visible for reduced motion or when the
 * intro has already run (client navigation).
 */
export function BootReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      const element = ref.current;
      let played = false;

      const run = () => {
        if (played) return;
        played = true;
        gsap.fromTo(
          element,
          { clipPath: "inset(100% 0 0 0)", y: 18 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 0.9,
            delay,
            ease: "power3.out",
            clearProps: "clipPath,transform",
          },
        );
      };

      if (document.documentElement.classList.contains("boot-done")) {
        run();
        return;
      }

      window.addEventListener("boot:done", run);
      return () => window.removeEventListener("boot:done", run);
    },
    { dependencies: [reduceMotion], scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
