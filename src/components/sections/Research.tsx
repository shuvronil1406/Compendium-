import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealWords } from "@/components/motion/Reveal";
import { GuardrailStepper } from "@/components/sections/GuardrailStepper";
import { research } from "@/data/research";

export function Research() {
  const entry = research[0];

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="section-pad relative overflow-clip border-t border-rule"
    >
      <div className="shell">
        <div className="notebook paper-shadow relative rotate-[-0.5deg] px-4 py-8 sm:px-7 md:px-10 md:py-12">
          <span
            aria-hidden="true"
            className="tape -top-4 left-[18%] h-8 w-28 -rotate-3"
          />

          <div className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-8">
            <aside className="col-span-12 md:col-span-3 md:pr-5">
              <div className="notebook-margin pl-4 md:min-h-[28rem]">
                <p className="font-display text-xl italic text-signal">
                  margin notes
                </p>
                <p className="mt-4 font-display text-[1.05rem] italic leading-snug text-ink/75">
                  One task set, four constraint levels. The question is whether
                  behaviour moves with the target age or just the trajectory.
                </p>
                <p className="mt-5 font-display text-[0.95rem] italic leading-snug text-ink/70">
                  Numbers below are from the frozen runs. Prose examples are
                  marked placeholder because the harness logs JSON actions.
                </p>
                <p className="mono mt-6 text-[0.6875rem] text-muted">
                  Qwen3.5-27B · temp 0
                </p>
              </div>
            </aside>

            <div className="col-span-12 md:col-span-9">
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/20 pb-3">
                  <RevealWords
                    id="research-title"
                    as="h2"
                    segments={[
                      { text: "Testing" },
                      { text: "guardrails", italic: true, className: "text-signal" },
                      { text: "on agent runs." },
                    ]}
                    className="max-w-[24ch] font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[0.98] tracking-[-0.03em] text-ink"
                  />
                  <span className="mono text-[0.6875rem] text-muted">
                    {entry.status} · 32 tasks
                  </span>
                </div>

                <p className="mt-5 max-w-[62ch] text-[1rem] leading-relaxed text-ink/80">
                  {entry.summary}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-ink/20 py-4 sm:grid-cols-4">
                  {entry.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[0.7rem] font-medium text-ink/70">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 text-[0.82rem] leading-snug text-ink/80">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link
                    href={`/work/${entry.slug}`}
                    data-cursor="View"
                    className="link-line group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-ink"
                  >
                    Read the case study
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-signal transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                  {entry.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noreferrer" : undefined}
                      data-cursor="Open"
                      className="link-line inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5"
                        strokeWidth={1.5}
                      />
                    </a>
                  ))}
                </div>

                <div className="mt-8 rotate-[0.6deg]">
                  <GuardrailStepper levels={entry.guardrailLevels} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
