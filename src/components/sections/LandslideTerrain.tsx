"use client";

import { useMemo, useState } from "react";
import { Droplets } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { TerrainField } from "@/components/webgl/TerrainField";
import {
  NER_CITIES,
  riskCssColor,
  riskFor,
  riskLabel,
} from "@/data/landslide";

export function LandslideTerrain() {
  const [rainfall, setRainfall] = useState(55);
  const [selectedId, setSelectedId] = useState("aizawl");

  const pins = useMemo(
    () =>
      NER_CITIES.map((city) => ({
        id: city.id,
        name: city.name,
        lat: city.lat,
        lon: city.lon,
        risk: riskFor(city, rainfall),
      })),
    [rainfall],
  );

  const selectedCity =
    NER_CITIES.find((city) => city.id === selectedId) ?? NER_CITIES[0];
  const selectedRisk = riskFor(selectedCity, rainfall);

  return (
    <section
      id="landslide"
      aria-labelledby="landslide-title"
      className="section-pad border-t border-rule"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="landslide-title"
                className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.03em]"
              >
                Reading the <em className="text-signal">slope.</em>
              </h2>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted">
                A field-note view of the North-East India terrain behind the
                Landslide Early Warning platform. Drag rainfall and click a
                pin.
              </p>
            </div>
            <span aria-hidden="true" className="stamp px-3 py-2">
              <span className="text-[0.6rem]">North-East</span>
              <span className="text-[0.75rem]">India</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-12 items-start gap-4 md:mt-10 md:gap-6">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="paper-cut-dark paper-shadow relative p-2.5 md:p-3">
              <div className="relative aspect-[16/10] overflow-hidden bg-paper-deep">
                <TerrainField
                  rainfall={rainfall}
                  pins={pins}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-paper-deep/90 px-3 pb-3 pt-2">
                  <div className="pointer-events-auto">
                    <label
                      htmlFor="rainfall"
                      className="flex items-center gap-2 text-xs font-medium text-ink"
                    >
                      <Droplets
                        aria-hidden="true"
                        className="size-3.5 text-signal"
                        strokeWidth={1.6}
                      />
                      Rainfall index
                      <span className="mono ml-auto text-[0.6875rem] text-muted">
                        {rainfall} / 100
                      </span>
                    </label>
                    <input
                      id="rainfall"
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={rainfall}
                      onChange={(event) => setRainfall(Number(event.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-rule-strong accent-[var(--signal)]"
                    />
                  </div>
                </div>
              </div>

              <p className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.625rem] text-muted">
                <span>
                  Elevation: real SRTM-derived terrain tiles, downsampled.
                  Risk values are illustrative.
                </span>
                <span className="mono">22.8–27.9°N / 90.7–95.0°E</span>
              </p>
            </div>
          </Reveal>

          <div className="col-span-12 flex flex-col gap-4 md:col-span-4">
            <Reveal delay={0.05}>
              <div className="paper-cut paper-shadow relative rotate-[1.2deg] p-4">
                <span
                  aria-hidden="true"
                  className="tape -top-3 right-6 h-7 w-20 rotate-6"
                />
                <p className="font-display text-xl italic text-[color:#A62F1C]">
                  {selectedCity.name}
                </p>
                <p className="mono text-[0.625rem] text-cream-ink/70">
                  {selectedCity.state} · {selectedCity.lat.toFixed(2)}°N{" "}
                  {selectedCity.lon.toFixed(2)}°E
                </p>

                <div className="mt-3 flex items-end gap-2">
                  <span
                    className="mono text-4xl leading-none"
                    style={{ color: riskCssColor(selectedRisk) }}
                  >
                    {Math.round(selectedRisk * 100)}
                  </span>
                  <span className="mb-0.5 text-[0.7rem] text-cream-ink/70">
                    risk index · {riskLabel(selectedRisk)}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-cream-ink/78">
                  {selectedCity.reason}
                </p>

                <p className="mt-3 border-t border-cream-ink/20 pt-2.5 text-[0.65rem] leading-relaxed text-cream-ink/70">
                  Illustrative values, not the risk agent&apos;s output. The
                  rainfall dataset and model scores are not committed in this
                  repo.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="grid grid-cols-2 gap-2">
                {pins.map((pin) => {
                  const active = pin.id === selectedId;
                  return (
                    <li key={pin.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(pin.id)}
                        aria-pressed={active}
                        className={`flex w-full items-center gap-2 border px-2.5 py-2 text-left transition-colors ${
                          active
                            ? "border-rule-strong bg-wash"
                            : "border-rule hover:border-rule-strong hover:bg-wash/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full"
                          style={{ background: riskCssColor(pin.risk) }}
                        />
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-medium text-ink">
                            {pin.name}
                          </span>
                          <span className="mono block text-[0.5625rem] text-muted">
                            {Math.round(pin.risk * 100)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-3 text-[0.625rem] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
                  High
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-marigold" aria-hidden="true" />
                  Watch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-teal" aria-hidden="true" />
                  Low
                </span>
                <span className="ml-auto">Click a pin or a city</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
