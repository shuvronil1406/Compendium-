"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

type HeroNameInteractiveProps = {
  text?: string;
  className?: string;
  id?: string;
};

const BASE_WEIGHT = 430;
const MAX_WEIGHT = 820;
const PROXIMITY_RADIUS = 230;
const ITALIC_RADIUS = 72;

export function HeroNameInteractive({
  text = "Shuvronil",
  className,
  id,
}: HeroNameInteractiveProps) {
  const { reduceMotion } = useMotionPreference();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const container = containerRef.current;
    const letters = letterRefs.current;
    if (!container) return;

    let raf = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let active = false;

    const currentWeights = new Array<number>(text.length).fill(BASE_WEIGHT);

    const update = () => {
      raf = 0;
      let needsMore = false;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;
        let targetWeight = BASE_WEIGHT;
        let italic = false;

        if (active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(pointerX - cx, pointerY - cy);

          if (dist < PROXIMITY_RADIUS) {
            const influence = 1 - dist / PROXIMITY_RADIUS;
            const eased = influence * influence;
            targetWeight = BASE_WEIGHT + (MAX_WEIGHT - BASE_WEIGHT) * eased;
          }
          italic = dist < ITALIC_RADIUS;
        }

        const next =
          currentWeights[idx] + (targetWeight - currentWeights[idx]) * 0.22;
        if (Math.abs(targetWeight - next) > 0.8) needsMore = true;
        currentWeights[idx] = next;

        el.style.fontVariationSettings = `"wght" ${next.toFixed(1)}`;
        el.style.fontWeight = String(Math.round(next));
        el.style.fontStyle = italic ? "italic" : "normal";
      });

      if (needsMore || active) {
        raf = window.requestAnimationFrame(update);
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const near =
        event.clientX >= rect.left - PROXIMITY_RADIUS &&
        event.clientX <= rect.right + PROXIMITY_RADIUS &&
        event.clientY >= rect.top - PROXIMITY_RADIUS &&
        event.clientY <= rect.bottom + PROXIMITY_RADIUS;

      if (near) {
        active = true;
        pointerX = event.clientX;
        pointerY = event.clientY;
        schedule();
      } else if (active) {
        active = false;
        schedule();
      }
    };

    const onLeave = () => {
      active = false;
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
      letters.forEach((el) => {
        if (!el) return;
        el.style.fontVariationSettings = "";
        el.style.fontWeight = "";
        el.style.fontStyle = "";
      });
    };
  }, [reduceMotion, text]);

  return (
    <h1
      ref={containerRef}
      id={id}
      aria-label={text}
      className={cn("select-none", className)}
    >
      {text.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          ref={(el) => {
            letterRefs.current[index] = el;
          }}
          aria-hidden="true"
          className="inline-block transition-colors duration-200"
        >
          {char}
        </span>
      ))}
    </h1>
  );
}
