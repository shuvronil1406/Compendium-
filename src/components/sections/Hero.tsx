import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroNameInteractive } from "@/components/motion/HeroNameInteractive";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealWipe } from "@/components/motion/Reveal";
import { ContourDoodle, HandUnderline } from "@/components/ui/HandMark";
import { TerrainField } from "@/components/webgl/TerrainField";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-clip border-b border-rule"
    >
      <div className="shell grid grid-cols-12 gap-x-4 gap-y-8 pt-10 pb-8 md:min-h-[calc(100svh-var(--header-height))] md:gap-x-6 md:pt-14 md:pb-10">
        <div className="col-span-12 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">
            Full-stack + AI · B.Tech CSE (AI), India
          </p>
          <p className="coord">{profile.coordinates}</p>
        </div>

        <div className="col-span-12 md:col-span-11">
          <HeroNameInteractive
            id="hero-title"
            text="Shuvronil"
            className="display-xl"
          />
        </div>

        <div className="col-span-12 grid grid-cols-12 items-start gap-x-4 gap-y-10 md:gap-x-6">
          <div className="col-span-12 flex flex-col justify-center md:col-span-6 md:pt-4">
            <h2 className="max-w-[20ch] font-display text-[clamp(2.1rem,4.3vw,3.9rem)] leading-[0.98] tracking-[-0.03em]">
              Full-stack products,{" "}
              <span className="relative inline-block">
                <span className="display-italic text-moss">powered by AI</span>
                <HandUnderline className="mt-0.5" />
              </span>
              .
            </h2>

            <div className="mt-8 flex items-start gap-4 border-t border-rule pt-5">
              <span
                aria-hidden="true"
                className="signal-dot mt-2 shrink-0"
              />
              <p className="max-w-[46ch] text-[0.95rem] leading-relaxed text-ink-soft">
                <span className="mr-2 font-medium text-ink">
                  {profile.currently.label}:
                </span>
                {profile.currently.text}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <Link
                  href="/#work"
                  className="link-line group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-ink"
                >
                  Selected work
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 text-moss transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/#contact"
                  className="link-line group inline-flex min-h-11 items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-ink"
                >
                  Contact
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </Magnetic>
            </div>

            <div className="mt-10 hidden items-center gap-3 md:flex">
              <ContourDoodle />
              <p className="max-w-[30ch] text-xs leading-relaxed text-muted">
                Survey notebook layout — elevation, slope, and model telemetry.
              </p>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6">
            <RevealWipe className="relative ml-auto w-full max-w-[35rem] border border-rule bg-paper-deep/65 p-3 md:p-4">
              <div className="hero-field relative">
                <TerrainField />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-rule pt-2.5 text-xs text-muted">
                <span className="inline-flex items-center gap-2">
                  <span className="signal-dot shrink-0" aria-hidden="true" />
                  <span>
                    Illustrative terrain metaphor: steep slopes + rain glow in
                    signal (not live telemetry).
                  </span>
                </span>
                <span className="coord">22.8°–27.9°N</span>
              </div>
            </RevealWipe>
          </div>
        </div>
      </div>
    </section>
  );
}
