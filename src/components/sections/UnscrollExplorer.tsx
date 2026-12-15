"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/motion/Reveal";
import { MovieCloudFallback } from "@/components/webgl/MovieCloudFallback";
import { TASTE_CLUSTERS } from "@/data/unscrollGraph";
import { tokens } from "@/lib/tokens";
import { useSceneCapability } from "@/lib/webglCapability";

const MovieCloudScene = dynamic(
  () => import("@/components/webgl/MovieCloudScene"),
  {
    ssr: false,
    loading: () => <MovieCloudFallback />,
  },
);

export function UnscrollExplorer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const { status, tier, nearViewport, inViewport, tabVisible } =
    useSceneCapability(containerRef, {
      delayMs: 120,
      rootMargin: "260px 0px",
    });

  const active = nearViewport && status === "ready" && tier !== "off";
  const paused = !inViewport || !tabVisible;
  const palette = tokens.color[theme];

  return (
    <section
      id="unscroll"
      aria-labelledby="unscroll-title"
      className="border-t border-rule py-16 md:py-24"
    >
      <div className="shell">
        <Reveal>
          <div className="grid grid-cols-12 items-start gap-x-4 gap-y-8 md:gap-x-6">
            <div className="col-span-12 md:col-span-4">
              <p className="section-kicker">Unscroll · taste space</p>
              <h3
                id="unscroll-title"
                className="display-md mt-3 max-w-[14ch]"
              >
                Movies clustered by{" "}
                <span className="display-italic text-moss">overlap</span>.
              </h3>
              <p className="mt-4 max-w-[38ch] text-[0.95rem] leading-relaxed text-ink-soft">
                Hover a node to pull its nearest taste neighbours closer.
                Positions reflect four clusters sampled from Unscroll&apos;s
                fixture profiles (`user_data.json` &amp; `friends_data.json`)
                over the TMDB 5000 dataset.
              </p>

              <ul className="mt-6 space-y-2 border-t border-rule pt-4 text-xs text-muted">
                {Object.values(TASTE_CLUSTERS).map((cluster) => (
                  <li key={cluster.label} className="flex items-center gap-2">
                    <span className="moss-dot" aria-hidden="true" />
                    <span>{cluster.label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Link
                  href="/work/unscroll"
                  data-cursor="View"
                  className="link-line group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
                >
                  Open Unscroll case study
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-moss transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>

            <div className="col-span-12 md:col-span-8">
              <div
                ref={containerRef}
                className="relative aspect-[16/10] w-full overflow-hidden border border-rule bg-paper-deep/55"
              >
                {active ? (
                  <MovieCloudScene
                    paused={paused}
                    colors={{
                      ink: palette.ink,
                      moss: palette.moss,
                      contour: palette.contour,
                      signal: palette.signal,
                      paper: palette.paper,
                    }}
                  />
                ) : (
                  <MovieCloudFallback />
                )}

                <p className="pointer-events-none absolute top-3 right-3 coord text-[0.625rem]">
                  {active
                    ? paused
                      ? "Paused"
                      : "Drag to orbit · hover node"
                    : "Static cluster map"}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
