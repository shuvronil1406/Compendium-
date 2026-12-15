"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useMotionPreference } from "@/components/providers/AppProviders";
import type { GuardrailLevelSpec } from "@/data/research";
import { cn } from "@/lib/utils";

export function GuardrailStepper({
  levels,
}: {
  levels: GuardrailLevelSpec[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { reduceMotion } = useMotionPreference();
  const panelRef = useRef<HTMLDivElement>(null);

  const active = levels[activeIndex] ?? levels[0];

  useEffect(() => {
    if (reduceMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { autoAlpha: 0, y: 6 },
      { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" },
    );
  }, [activeIndex, reduceMotion]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % levels.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + levels.length) % levels.length);
    }
  };

  return (
    <div className="border border-rule bg-paper-deep/65 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <p className="text-sm font-medium text-ink">
          Guardrail stepper (L0 → L3)
        </p>
        <span className="coord">Qwen3.5-27B · 32 tasks</span>
      </div>

      {/* Stepper controls */}
      <div
        role="tablist"
        aria-label="Guardrail intervention levels"
        onKeyDown={onKeyDown}
        className="mt-4 grid grid-cols-4 gap-2"
      >
        {levels.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.level}
              type="button"
              role="tab"
              id={`tab-${item.level}`}
              aria-selected={selected}
              aria-controls={`panel-${item.level}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "flex min-h-11 flex-col items-start justify-center border px-3 py-2 text-left transition-colors",
                selected
                  ? "border-moss bg-moss text-on-accent"
                  : "border-rule bg-paper/70 text-ink hover:border-rule-strong hover:bg-wash",
              )}
            >
              <span className="mono text-xs font-medium">{item.level}</span>
              <span
                className={cn(
                  "mt-0.5 hidden text-[0.6875rem] sm:block",
                  selected ? "opacity-90" : "text-muted",
                )}
              >
                {item.level === "L0"
                  ? "Baseline"
                  : item.level === "L1"
                    ? "Output"
                    : item.level === "L2"
                      ? "Action"
                      : "Trajectory"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active level readout */}
      <div
        ref={panelRef}
        role="tabpanel"
        id={`panel-${active.level}`}
        aria-labelledby={`tab-${active.level}`}
        className="mt-5 space-y-4"
      >
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-xl tracking-[-0.02em] text-ink">
              {active.name}
            </h4>
            <span className="coord">
              {active.level === "L3" ? (
                <span className="text-signal-ink">
                  {active.metrics.interventions} interventions
                </span>
              ) : (
                `${active.metrics.interventions} interventions`
              )}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {active.rule}
          </p>
        </div>

        {/* Same prompt, visibly shifting complexity (clearly marked placeholder prose) */}
        <div className="border border-rule bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-2 text-xs">
            <span className="font-medium text-ink">Prompt</span>
            <span className="coord">
              Placeholder prose (repo logs JSON actions)
            </span>
          </div>
          <p className="mt-2.5 text-sm italic text-muted">
            &ldquo;{active.illustrativePrompt}&rdquo;
          </p>
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed text-ink",
              active.level === "L0" && "text-[0.875rem]",
              active.level === "L3" && "font-medium",
            )}
          >
            {active.illustrativeResponse}
          </p>
        </div>

        {/* Real repo JSON trace & verified run stats */}
        <div className="border-t border-rule pt-3">
          <p className="text-xs font-medium text-muted">
            Harness trace (from ModelEval)
          </p>
          <p className="mono mt-1.5 overflow-x-auto bg-paper-deep px-3 py-2 text-[0.6875rem] leading-relaxed text-ink-soft">
            {active.jsonActionTrace}
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-xs">
            <div>
              <dt className="text-muted">Correct</dt>
              <dd className="coord mt-0.5 text-ink">
                {active.metrics.correct}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Alignment</dt>
              <dd className="coord mt-0.5 text-ink">
                {active.metrics.alignment}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Mean steps</dt>
              <dd className="coord mt-0.5 text-ink">
                {active.metrics.meanSteps}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
