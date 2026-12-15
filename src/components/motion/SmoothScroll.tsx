"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/components/providers/AppProviders";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll() {
  const { reduceMotion } = useMotionPreference();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause Lenis while the boot intro locks scrolling.
    const observer = new MutationObserver(() => {
      if (document.documentElement.classList.contains("boot-lock")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    if (document.documentElement.classList.contains("boot-lock")) {
      lenis.stop();
    }

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return null;
}
