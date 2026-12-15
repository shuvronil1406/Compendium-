"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "@/components/providers/AppProviders";

type ContourRow = {
  baseY: number;
  amp: number;
  freq: number;
  phase: number;
  opacity: number;
  isSignalHint?: boolean;
};

const ROWS: ContourRow[] = [
  { baseY: 95, amp: 26, freq: 0.0042, phase: 0.3, opacity: 0.22 },
  { baseY: 165, amp: 32, freq: 0.0045, phase: 0.9, opacity: 0.28 },
  { baseY: 235, amp: 36, freq: 0.0041, phase: 1.4, opacity: 0.24 },
  { baseY: 310, amp: 28, freq: 0.0048, phase: 2.0, opacity: 0.32, isSignalHint: true },
  { baseY: 385, amp: 38, freq: 0.0038, phase: 2.5, opacity: 0.25 },
  { baseY: 465, amp: 30, freq: 0.0046, phase: 3.1, opacity: 0.3 },
  { baseY: 545, amp: 35, freq: 0.0042, phase: 3.7, opacity: 0.22 },
  { baseY: 625, amp: 28, freq: 0.005, phase: 4.2, opacity: 0.28 },
  { baseY: 705, amp: 34, freq: 0.004, phase: 4.8, opacity: 0.24 },
  { baseY: 785, amp: 29, freq: 0.0044, phase: 5.4, opacity: 0.2 },
];

function buildPath(
  row: ContourRow,
  pointerX: number,
  pointerY: number,
  scrollRatio: number,
  bendStrength: number,
) {
  const width = 1440;
  const steps = 28;
  const dx = width / steps;
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i <= steps; i += 1) {
    const x = i * dx;
    const ridge =
      Math.sin(x * row.freq + row.phase + scrollRatio * 1.4) * row.amp +
      Math.cos(x * row.freq * 1.9 - row.phase) * (row.amp * 0.38);
    let y = row.baseY + ridge;

    if (bendStrength > 0.001) {
      const distX = x - pointerX;
      const distY = y - pointerY;
      const dist = Math.hypot(distX, distY);
      const influence = Math.max(0, 1 - dist / 340);
      y += influence * influence * bendStrength * (distY >= 0 ? 34 : -34);
    }

    pts.push({ x, y });
  }

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const xc = (pts[i].x + pts[i + 1].x) / 2;
    const yc = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function TopographyBackground() {
  const { reduceMotion } = useMotionPreference();
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (reduceMotion) return;

    let raf = 0;
    let targetX = 720;
    let targetY = 420;
    let liveX = 720;
    let liveY = 420;
    let targetScroll = 0;
    let liveScroll = 0;
    let bendTarget = 0;
    let bendLive = 0;
    let active = true;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    const draw = () => {
      raf = 0;
      if (!active) return;

      liveX += (targetX - liveX) * 0.08;
      liveY += (targetY - liveY) * 0.08;
      liveScroll += (targetScroll - liveScroll) * 0.08;
      bendLive += (bendTarget - bendLive) * 0.08;

      ROWS.forEach((row, index) => {
        const el = pathRefs.current[index];
        if (!el) return;
        el.setAttribute("d", buildPath(row, liveX, liveY, liveScroll, bendLive));
        const densityBoost = 0.78 + Math.sin(liveScroll * Math.PI) * 0.35;
        el.style.opacity = String(
          Math.min(0.45, row.opacity * densityBoost).toFixed(3),
        );
      });

      if (svgRef.current) {
        // Subtle hue shift from moss-contour toward warm signal-tint mid-scroll, then back.
        const hueShift = Math.sin(liveScroll * Math.PI) * 14;
        svgRef.current.style.filter = `hue-rotate(${hueShift.toFixed(1)}deg)`;
      }

      const settled =
        Math.abs(targetX - liveX) < 0.5 &&
        Math.abs(targetY - liveY) < 0.5 &&
        Math.abs(targetScroll - liveScroll) < 0.002 &&
        Math.abs(bendTarget - bendLive) < 0.005;

      if (!settled) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (!raf && active && !document.hidden) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      targetX = (event.clientX / Math.max(window.innerWidth, 1)) * 1440;
      targetY = (event.clientY / Math.max(window.innerHeight, 1)) * 900;
      bendTarget = 1;
      schedule();
    };

    const onPointerLeave = () => {
      bendTarget = 0;
      schedule();
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      schedule();
    };

    const onVisibility = () => {
      active = !document.hidden;
      if (active) schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    onScroll();

    return () => {
      active = false;
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {ROWS.map((row, index) => (
          <path
            key={row.baseY}
            ref={(el) => {
              pathRefs.current[index] = el;
            }}
            d={buildPath(row, 720, 420, 0, 0)}
            fill="none"
            stroke={row.isSignalHint ? "var(--moss)" : "var(--contour)"}
            strokeWidth={row.isSignalHint ? "1.2" : "1"}
            opacity={row.opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
