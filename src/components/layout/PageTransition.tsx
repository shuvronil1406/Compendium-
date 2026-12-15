"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import { useMotionPreference } from "@/components/providers/AppProviders";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (!ref.current) return;

      if (
        !reduceMotion &&
        !document.documentElement.classList.contains("reduce-motion")
      ) {
        gsap.fromTo(
          ref.current,
          { clipPath: "inset(0 0 100% 0)", autoAlpha: 0.65 },
          {
            clipPath: "inset(0 0 0% 0)",
            autoAlpha: 1,
            duration: 0.48,
            ease: "power3.out",
            clearProps: "clipPath,opacity,visibility",
          },
        );
      }

      const id = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => window.cancelAnimationFrame(id);
    },
    { dependencies: [pathname, reduceMotion], scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
