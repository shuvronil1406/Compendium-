"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { projects, type Project } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ACCENTS: Record<string, string> = {
  distraai: "var(--signal)",
  "cognitive-age-guardrails": "var(--marigold)",
  unscroll: "var(--teal)",
};

const CARD_CLASSES = [
  "torn-a w-[82vw] sm:w-[30rem] lg:w-[36rem] rotate-[-2.2deg]",
  "torn-b w-[82vw] sm:w-[26rem] lg:w-[31rem] rotate-[1.6deg] lg:mt-16",
  "torn-a w-[82vw] sm:w-[32rem] lg:w-[38rem] rotate-[-1.1deg] lg:-mt-8",
];

export function SelectedWork() {
  const { reduceMotion } = useMotionPreference();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const floatRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useGSAP(
    () => {
      if (reduceMotion || !sectionRef.current || !trackRef.current) return;
      if (document.documentElement.classList.contains("reduce-motion")) return;

      const media = gsap.matchMedia();
      media.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance() + 120}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      });

      return () => media.revert();
    },
    { dependencies: [reduceMotion], scope: sectionRef },
  );

  useEffect(() => {
    const el = floatRef.current;
    if (!el || reduceMotion || !finePointer) return;

    xToRef.current = gsap.quickTo(el, "x", { duration: 0.34, ease: "power3.out" });
    yToRef.current = gsap.quickTo(el, "y", { duration: 0.34, ease: "power3.out" });

    return () => {
      xToRef.current = null;
      yToRef.current = null;
    };
  }, [finePointer, reduceMotion]);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !finePointer || !xToRef.current || !yToRef.current) return;
    const offsetX = Math.min(window.innerWidth - 360, event.clientX + 28);
    const offsetY = Math.max(96, Math.min(window.innerHeight - 300, event.clientY - 140));
    xToRef.current(offsetX);
    yToRef.current(offsetY);
  };

  const showFloatingPreview = finePointer && !reduceMotion;

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-title"
      className="relative overflow-clip border-y border-rule py-16 md:py-24 lg:h-[100svh] lg:py-0"
    >
      <span
        aria-hidden="true"
        className="type-art word-art-work pointer-events-none absolute -right-[18vw] top-2 w-[70vw] rotate-[6deg] text-ink/[0.055] lg:top-1/2 lg:w-[46vw] lg:-translate-y-1/2"
      />
      <h2 id="work-title" className="sr-only">
        Work
      </h2>

      <div className="shell relative flex h-full flex-col justify-center lg:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">
            Three builds, <em className="text-signal">in detail.</em>
          </p>
          <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
            Each card opens a full case study: what I built, what the data holds,
            and where the prototype stops.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto pb-6 lg:mt-14 lg:flex-1 lg:overflow-visible lg:pb-0">
          <div
            ref={trackRef}
            onPointerMove={handleMove}
            onPointerLeave={() => setHovered(null)}
            className="flex w-max items-start gap-6 md:gap-10 lg:pr-[10vw]"
          >
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                data-cursor="View"
                onPointerEnter={() => setHovered(project)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(project)}
                onBlur={() => setHovered(null)}
                aria-label={`${project.title}: ${project.outcome}`}
                style={
                  {
                    "--accent": ACCENTS[project.slug] ?? "var(--signal)",
                  } as React.CSSProperties
                }
                className={`paper-cut paper-shadow group relative block shrink-0 snap-start p-5 sm:p-7 ${CARD_CLASSES[index]} `}
              >
                <span
                  aria-hidden="true"
                  className="tape -top-4 left-1/2 h-8 w-28 -translate-x-1/2 -rotate-2"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-5 bottom-5 size-2.5 rounded-full"
                  style={{ background: "var(--accent)" }}
                />
                <div className="flex items-baseline justify-between gap-4 border-b border-cream-ink/25 pb-3">
                  <span className="mono text-[0.6875rem] text-cream-ink/70">
                    {project.index} / {project.category}
                  </span>
                  <span className="mono text-[0.6875rem] text-cream-ink/55">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 max-w-[18ch] font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[0.98] tracking-[-0.03em] text-cream-ink">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-[44ch] text-[0.92rem] leading-relaxed text-cream-ink/80">
                  {project.outcome}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-cream-ink/25 pt-3 text-[0.78rem]">
                  <div>
                    <dt className="text-cream-ink/55">Role</dt>
                    <dd className="mt-0.5 text-cream-ink/85">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-cream-ink/55">Stack</dt>
                    <dd className="mt-0.5 text-cream-ink/85">
                      {project.stack.slice(0, 4).join(" · ")}
                    </dd>
                  </div>
                </dl>

                <span className="mt-6 inline-flex items-center gap-2 font-display text-lg italic text-cream-ink">
                  Read the case study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </Link>
            ))}

            <div className="hidden w-[18rem] shrink-0 self-center lg:block">
              <p className="font-display text-2xl italic leading-snug text-muted">
                More experiments live on GitHub.
              </p>
              <a
                href="https://github.com/shuvronil1406"
                target="_blank"
                rel="noreferrer"
                className="link-line mt-3 inline-flex min-h-11 items-center text-sm text-ink"
                data-cursor="Open"
              >
                github.com/shuvronil1406
              </a>
            </div>
          </div>
        </div>

        <p className="mt-3 flex items-center justify-between gap-4 text-xs text-muted lg:mt-0">
          <span className="lg:hidden">Swipe the cards →</span>
          <span className="mono hidden lg:inline">Scroll to pan →</span>
          <span className="mono">01–03 / 03</span>
        </p>
      </div>

      {showFloatingPreview ? (
        <div
          ref={floatRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[19rem] rotate-[2deg] bg-paper p-2 shadow-xl transition-opacity duration-200 md:block"
          style={{
            opacity: hovered ? 1 : 0,
            visibility: hovered ? "visible" : "hidden",
          }}
        >
          {hovered ? (
            <>
              <ProjectPreview project={hovered} />
              <div className="mt-2 flex items-center justify-between gap-2 px-0.5 text-xs text-muted">
                <span className="truncate font-medium text-ink">
                  {hovered.shortTitle}
                </span>
                <span className="mono shrink-0">
                  {hovered.coordinates ?? hovered.index}
                </span>
              </div>
            </>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
