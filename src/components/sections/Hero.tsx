import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { BootReveal } from "@/components/motion/BootReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { Signature } from "@/components/ui/Signature";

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
      className="relative overflow-clip pb-14 pt-8 md:pb-20 md:pt-10"
    >
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-3 text-sm text-muted">
          <p>Full-stack + AI · India</p>
        </div>

        <div className="mt-3 grid grid-cols-12 items-start gap-x-4 gap-y-10 md:mt-5 md:gap-x-6">
          <div className="col-span-12 md:col-span-9">
            <h1 id="hero-title" className="sr-only">
              Shuvronil Ganguly
            </h1>
            <Signature className="w-full -rotate-[2.1deg]" />

            <BootReveal delay={0.08} className="mt-7 md:mt-9">
              <div className="relative max-w-[34rem] rotate-[1.3deg]">
                <Tape className="-top-4 left-10 h-8 w-28 -rotate-3" />
                <div className="paper-cut torn-a paper-shadow px-5 py-4 sm:px-6 sm:py-5">
                  <p className="font-display text-[clamp(1.55rem,3.4vw,2.7rem)] leading-[1.04] tracking-[-0.03em] text-cream-ink">
                    Full-stack products,{" "}
                    <em className="font-normal text-[color:#A62F1C]">
                      powered by AI.
                    </em>
                  </p>
                </div>
              </div>
            </BootReveal>

            <BootReveal delay={0.24} className="mt-7 md:ml-16 md:mt-9">
              <aside className="relative max-w-[26rem] rotate-[1.8deg]">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 z-10 size-3 -translate-x-1/2 rounded-full bg-signal shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                />
                <div className="paper-cut torn-b px-5 py-4">
                  <p className="font-display text-lg italic text-[color:#A62F1C]">
                    Currently
                  </p>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-cream-ink/85">
                    {profile.currently.text}
                  </p>
                </div>
              </aside>
            </BootReveal>

            <BootReveal delay={0.38} className="mt-7 md:mt-9">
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
            </BootReveal>
          </div>

          <BootReveal
            delay={0.16}
            className="col-span-8 col-start-3 sm:col-span-6 sm:col-start-5 md:col-span-3 md:col-start-10 md:mt-2"
          >
            <figure className="relative rotate-[3.2deg]">
              <Tape className="-top-3 left-6 h-7 w-24 -rotate-6" />
              <Tape scotch className="-bottom-4 right-4 h-8 w-20 rotate-[8deg]" />
              <div className="paper-cut paper-shadow p-2.5 sm:p-3">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[url('/textures/paper-kraft.webp')] bg-cover bg-center opacity-80 mix-blend-luminosity"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[url('/textures/paper-stain.webp')] bg-cover bg-center opacity-30 mix-blend-multiply"
                  />
                  <Image
                    src="/trans-image.webp"
                    alt="Portrait of Shuvronil Ganguly."
                    fill
                    priority
                    sizes="(max-width: 768px) 55vw, 22vw"
                    className="relative z-10 object-contain object-bottom"
                  />
                </div>
                <figcaption className="mt-2 flex items-baseline justify-between gap-2 font-display text-[0.8rem] italic text-cream-ink/75">
                  <span>me, mid-debug</span>
                  <span className="mono text-[0.6rem] not-italic">2026</span>
                </figcaption>
              </div>
            </figure>
          </BootReveal>
        </div>
      </div>
    </section>
  );
}
