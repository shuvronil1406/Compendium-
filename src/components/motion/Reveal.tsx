"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      gsap.fromTo(
        ref.current,
        { y, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once,
          },
        },
      );
    },
    { dependencies: [reduceMotion], scope: ref },
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

type RevealLinesProps = {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  start?: string;
  id?: string;
};

export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  start = "top 85%",
  id,
}: RevealLinesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;
      const items = ref.current.querySelectorAll<HTMLElement>(
        ".mask-line > span",
      );
      if (!items.length) return;

      gsap.from(items, {
        yPercent: 112,
        duration: 0.95,
        delay,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ref.current,
          start,
          once: true,
        },
      });
    },
    { dependencies: [reduceMotion], scope: ref },
  );

  return (
    <div ref={ref} className={className} id={id}>
      {lines.map((line, index) => (
        <span className="mask-line" key={`${line}-${index}`}>
          <span className={lineClassName}>{line}</span>
        </span>
      ))}
    </div>
  );
}

type WordSegment = {
  text: string;
  italic?: boolean;
  className?: string;
};

export function RevealWords({
  segments,
  className,
  as: Tag = "h2",
  id,
  delay = 0,
  start = "top 88%",
}: {
  segments: WordSegment[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  delay?: number;
  start?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { reduceMotion } = useMotionPreference();

  const words = segments.flatMap((seg) =>
    seg.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({
        word,
        italic: seg.italic,
        className: seg.className,
      })),
  );

  const plainLabel = segments.map((s) => s.text).join(" ");

  useGSAP(
    () => {
      if (reduceMotion || !ref.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      const items = ref.current.querySelectorAll<HTMLElement>("[data-word]");
      if (!items.length) return;

      gsap.from(items, {
        yPercent: 108,
        autoAlpha: 0,
        duration: 0.72,
        delay,
        stagger: 0.045,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: ref.current,
          start,
          once: true,
        },
      });
    },
    { dependencies: [reduceMotion], scope: ref },
  );

  return (
    <Tag ref={ref} id={id} aria-label={plainLabel} className={className}>
      {words.map((item, idx) => (
        <span
          key={`${item.word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <span
            data-word
            className={cn(
              "inline-block",
              item.italic && "display-italic",
              item.className,
            )}
          >
            {item.word}
          </span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}

export function RevealWipe({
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

      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 0.65,
          delay,
          ease: "power3.inOut",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        },
      );
    },
    { dependencies: [reduceMotion], scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ParallaxImage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (reduceMotion || !wrap.current || !inner.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      gsap.fromTo(
        inner.current,
        { yPercent: -3.5 },
        {
          yPercent: 3.5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        },
      );
    },
    { dependencies: [reduceMotion], scope: wrap },
  );

  return (
    <div ref={wrap} className={cn("overflow-hidden", className)}>
      <div ref={inner} className="relative h-full w-full">
        {children}
      </div>
    </div>
  );
}
