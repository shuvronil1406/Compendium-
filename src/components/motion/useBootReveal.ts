"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";

/**
 * Clips an element up from the bottom as the boot intro's curtain lifts.
 * Returns a ref to place on the existing element, so layout is untouched.
 * The element is put into its hidden state before paint to avoid a flash of
 * the finished page. Reduced motion leaves the element visible.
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

      const hide = () => {
        gsap.set(element, { clipPath: "inset(100% 0 0 0)", y: 18 });
      };

      const run = () => {
        if (played) return;
        played = true;
        gsap.to(element, {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          duration: 1.15,
          delay,
          ease: "power3.out",
          clearProps: "clipPath,transform",
        });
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
    { dependencies: [delay, reduceMotion] },
  );

  return ref;
}
