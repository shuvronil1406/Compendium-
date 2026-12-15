"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useTheme } from "@/components/providers/AppProviders";
import { TerrainFallback } from "@/components/webgl/TerrainFallback";
import { tokens } from "@/lib/tokens";
import { useSceneCapability } from "@/lib/webglCapability";

const TerrainScene = dynamic(() => import("@/components/webgl/TerrainScene"), {
  ssr: false,
  loading: () => <TerrainFallback />,
});

export function TerrainField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const { status, tier, inViewport, tabVisible } = useSceneCapability(
    containerRef,
    { delayMs: 280 },
  );

  const active = status === "ready" && tier !== "off";
  const paused = !inViewport || !tabVisible;
  const palette = tokens.color[theme];

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {active ? (
        <TerrainScene
          tier={tier}
          paused={paused}
          colors={{
            paper: palette.paper,
            moss: palette.moss,
            contour: palette.contour,
            signal: palette.signal,
            ink: palette.ink,
          }}
        />
      ) : (
        <div className="absolute inset-0">
          <TerrainFallback />
        </div>
      )}

      <p className="pointer-events-none absolute top-1 right-1 coord text-[0.625rem]">
        {active ? (paused ? "Paused" : "Terrain · live") : "Static contours"}
      </p>
    </div>
  );
}
