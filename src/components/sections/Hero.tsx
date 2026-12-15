import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/motion/Magnetic";
import { Signature } from "@/components/ui/Signature";
import { HandArrow } from "@/components/ui/HandMark";

function Tape({
  className,
  scotch = false,
}: {
  className?: string;
  scotch?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`tape ${scotch ? "tape-scotch" : ""} ${className ?? ""}`}
    />
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-clip pb-14 pt-8 md:pb-24 md:pt-12"
    >
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-3 text-sm text-muted">
          <p>Full-stack + AI · India</p>
          <p className="mono text-[0.6875rem] tracking-[0.04em]">
            22.8°–27.9°N · 90.7°–95.0°E
          </p>
        </div>

        <div className="relative mt-3 grid grid-cols-12 items-start gap-x-4 gap-y-8 md:mt-6 md:gap-x-6">
          <div className="relative z-10 col-span-12 md:col-span-8">
            <h1 id="hero-title" className="sr-only">
              Shuvronil Ganguly
            </h1>
            <Signature className="w-[98%] -rotate-[2.4deg] md:w-[94%]" />
            <p className="mt-2 ml-1 max-w-[38ch] -rotate-[1deg] text-sm leading-relaxed text-muted md:mt-3">
              I build the whole thing: interface, services, and the models
              underneath.
            </p>
          </div>

          <figure className="relative col-span-8 col-start-3 rotate-[3.2deg] sm:col-span-6 sm:col-start-5 md:col-span-4 md:col-start-9 md:-mt-8 md:ml-[-1.5rem]">
            <Tape className="-top-3 left-6 h-7 w-24 -rotate-6" />
            <Tape
              scotch
              className="-bottom-4 right-4 h-8 w-20 rotate-[8deg]"
            />
            <div className="paper-cut paper-shadow p-2.5 sm:p-3">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                <Image
                  src="/portrait.jpg"
                  alt="Shuvronil Ganguly, photographed at a table."
                  fill
                  priority
                  sizes="(max-width: 768px) 55vw, 26vw"
                  className="object-cover object-[50%_24%] saturate-[0.82] contrast-[1.03]"
                />
              </div>
              <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-display text-[0.8rem] italic text-cream-ink/75">
                <span>me, mid-debug</span>
                <span className="mono text-[0.6rem] not-italic">2026</span>
              </figcaption>
            </div>
          </figure>

          <div className="relative col-span-12 mt-2 md:col-span-7 md:-mt-4">
            <Tape className="-top-4 left-10 h-8 w-28 -rotate-3" />
            <div className="paper-cut torn-a paper-shadow rotate-[1.4deg] px-5 py-5 sm:px-7 sm:py-6">
              <p className="font-display text-[clamp(1.7rem,4vw,3.1rem)] leading-[1.02] tracking-[-0.03em] text-cream-ink">
                Full-stack products,{" "}
                <em className="font-normal text-[color:#A62F1C]">
                  powered by AI.
                </em>
              </p>
            </div>
            <HandArrow className="mt-1 ml-8 hidden -rotate-6 md:block" />
          </div>

          <aside className="relative col-span-12 rotate-[2.2deg] md:col-span-4 md:col-start-9 md:mt-2">
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 z-10 size-3 -translate-x-1/2 rounded-full bg-signal shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
            />
            <div className="paper-cut torn-b px-5 py-5">
              <p className="font-display text-lg italic text-[color:#A62F1C]">
                Currently
              </p>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-cream-ink/85">
                {profile.currently.text}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 md:mt-14">
          <div className="relative inline-flex rotate-[-6deg]">
            <span aria-hidden="true" className="stamp px-3 py-2 text-center">
              <span className="text-[0.6rem]">North-East</span>
              <span className="text-[0.75rem]">India</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Magnetic>
              <Link
                href="/#work"
                data-cursor="Go"
                className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-ink"
              >
                Selected work
                <ArrowDownRight
                  aria-hidden="true"
                  className="size-4 text-signal transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/#contact"
                data-cursor="Go"
                className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-ink"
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
        </div>
      </div>
    </section>
  );
}
