"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";

/**
 * Clips an element up from the bottom once the boot intro's Welcome card has
 * finished. Returns a ref to place on the existing element, so layout is
 * untouched. Reduced motion leaves the element visible.
 */
export function useBootReveal<T extends HTMLElement = HTMLElement>(delay = 0) {
  const ref = useRef<T>(null);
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
    { dependencies: [delay, reduceMotion] },
  );

  return ref;
}
