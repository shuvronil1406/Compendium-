"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useMotionPreference } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/motion/Reveal";
import { WorkRow } from "@/components/ui/WorkRow";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/data/projects";

export function SelectedWork() {
  const { reduceMotion } = useMotionPreference();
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

  useEffect(() => {
    const el = floatRef.current;
    if (!el || reduceMotion || !finePointer) return;

    xToRef.current = gsap.quickTo(el, "x", {
      duration: 0.34,
      ease: "power3.out",
    });
    yToRef.current = gsap.quickTo(el, "y", {
      duration: 0.34,
      ease: "power3.out",
    });

    return () => {
      xToRef.current = null;
      yToRef.current = null;
    };
  }, [finePointer, reduceMotion]);

  const handleRowMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !finePointer || !xToRef.current || !yToRef.current) {
      return;
    }
    const offsetX = Math.min(window.innerWidth - 360, event.clientX + 28);
    const offsetY = Math.max(
      96,
      Math.min(window.innerHeight - 280, event.clientY - 120),
    );
    xToRef.current(offsetX);
    yToRef.current(offsetY);
  };

  const showFloatingPreview = finePointer && !reduceMotion;

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="section-pad relative"
    >
      <div className="shell">
        <SectionHeading
          kicker="Selected work"
          meta="03 builds"
          id="work-title"
          segments={[
            { text: "Three builds," },
            { text: "in detail.", italic: true, className: "text-moss" },
          ]}
          note={
            <>
              Each entry opens a full case study: what I built, what the data
              holds, and where the prototype stops.
            </>
          }
        />

        <div
          className="mt-12 md:mt-20"
          onPointerMove={handleRowMove}
          onPointerLeave={() => setHovered(null)}
        >
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <WorkRow
                project={project}
                hideInlineOnDesktop={showFloatingPreview}
                onHover={(active) => setHovered(active ? project : null)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
          <p className="text-sm text-muted">
            More experiments live on{" "}
            <a
              href="https://github.com/shuvronil1406"
              target="_blank"
              rel="noreferrer"
              data-cursor="Open"
              className="link-line text-ink"
            >
              GitHub
            </a>
            .
          </p>
          <p className="coord">01–03 / 03</p>
        </Reveal>
      </div>

      {showFloatingPreview ? (
        <div
          ref={floatRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[20rem] border border-rule-strong bg-paper p-2 shadow-sm transition-opacity duration-200 md:block"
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
                <span className="coord shrink-0">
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
