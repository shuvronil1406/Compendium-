import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { profile } from "@/data/profile";

function Tape({ className }: { className?: string }) {
  return <span aria-hidden="true" className={`tape ${className ?? ""}`} />;
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            id="about-title"
            className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]"
          >
            A few things <em>about me.</em>
          </h2>
          <p className="mono text-[0.6875rem] text-muted">India · Year 3</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:mt-14 md:grid-cols-6 md:gap-5">
          <Reveal className="col-span-2 row-span-2 md:col-span-2">
            <figure className="relative rotate-[-2.4deg]">
              <Tape className="-top-3 left-5 h-7 w-24 -rotate-6" />
              <div className="paper-cut paper-shadow p-2.5">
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
                    sizes="(max-width: 768px) 90vw, 28vw"
                    className="relative z-10 object-contain object-bottom"
                  />
                </div>
                <figcaption className="mt-2 flex items-baseline justify-between font-display text-sm italic text-cream-ink/70">
                  <span>{profile.fullName}</span>
                  <span className="mono text-[0.6rem] not-italic">India</span>
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal
            delay={0.04}
            className="col-span-2 md:col-span-4"
          >
            <div className="paper-cut torn-b paper-shadow h-full rotate-[0.8deg] p-5 sm:p-7">
              {profile.bio.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "font-display text-[clamp(1.25rem,2vw,1.7rem)] leading-[1.35] tracking-[-0.015em] text-cream-ink"
                      : "mt-4 text-[0.95rem] leading-relaxed text-cream-ink/78"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="col-span-2 md:col-span-2">
            <div className="paper-cut paper-shadow h-full rotate-[-1.2deg] p-5">
              <MapPin
                aria-hidden="true"
                className="size-5 text-[color:#A62F1C]"
                strokeWidth={1.6}
              />
              <p className="mt-3 font-display text-2xl leading-tight text-cream-ink">
                Based in India
              </p>
              <p className="mono mt-2 text-[0.6875rem] leading-relaxed text-cream-ink/70">
                {profile.coordinates}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-cream-ink/70">
                Third-year B.Tech, Computer Science &amp; Engineering (AI).
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="col-span-2 md:col-span-2">
            <div className="paper-cut-dark paper-shadow h-full rotate-[1.4deg] p-5">
              <p className="font-display text-xl italic text-marigold">
                Currently
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {profile.currently.text}
              </p>
              <p className="mt-4 border-t border-rule pt-3 text-xs leading-relaxed text-muted">
                Learning in public: multi-agent orchestration and LLM evaluation
                harnesses.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="col-span-2 md:col-span-3">
            <div className="paper-cut paper-shadow h-full rotate-[-0.6deg] p-5">
              <p className="font-display text-xl text-cream-ink">
                Off the screen
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cream-ink/75">
                I shoot and edit video. Cutting footage teaches the same thing as
                editing an interface: leave only what carries weight.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="col-span-2 md:col-span-3">
            <div className="paper-cut-dark paper-shadow h-full rotate-[0.9deg] p-5">
              <p className="font-display text-xl text-ink">What I reach for</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                TypeScript and React on the surface, Python and scikit-learn
                underneath, and a terminal open somewhere in between.
              </p>
              <p className="mono mt-4 text-[0.625rem] text-muted">
                Full-stack first. Models second. Both shipped.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
