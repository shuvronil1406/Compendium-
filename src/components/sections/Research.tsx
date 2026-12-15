import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { GuardrailStepper } from "@/components/sections/GuardrailStepper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { research } from "@/data/research";

export function Research() {
  const entry = research[0];

  return (
    <section
      id="research"
      aria-labelledby="research-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <SectionHeading
          kicker="Evaluation & guardrails"
          meta="32 tasks · L0–L3"
          id="research-title"
          segments={[
            { text: "Testing" },
            { text: "guardrails", italic: true, className: "text-moss" },
            { text: "on agent runs." },
          ]}
          note="An independent browser benchmark and harness. Claims stay strictly inside what the telemetry logs show."
        />

        <Reveal className="mt-12 md:mt-20">
          <div className="grid grid-cols-12 gap-x-4 gap-y-10 border-t border-rule pt-8 md:gap-x-6 md:pt-12">
            <div className="col-span-12 md:col-span-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="inline-flex items-center gap-2 border border-rule px-2.5 py-1 text-xs font-medium text-ink">
                  <span className="moss-dot" aria-hidden="true" />
                  {entry.status}
                </span>
                <span className="coord">{entry.model} · Playwright</span>
              </div>

              <h3 className="mt-6 max-w-[22ch] font-display text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.025em] text-balance">
                {entry.question}
              </h3>

              <p className="mt-5 max-w-[48ch] text-[1rem] leading-relaxed text-ink-soft">
                {entry.summary}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-rule pt-5 sm:grid-cols-2">
                {entry.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-medium text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-sm text-ink-soft">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/work/${entry.slug}`}
                  data-cursor="View"
                  className="link-line group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-ink"
                >
                  Read the case study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
            </div>

            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <GuardrailStepper levels={entry.guardrailLevels} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
