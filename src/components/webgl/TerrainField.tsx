"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useTheme } from "@/components/providers/AppProviders";
import { TerrainFallback } from "@/components/webgl/TerrainFallback";
import { tokens } from "@/lib/tokens";
import { useSceneCapability } from "@/lib/webglCapability";
import type { TerrainPin } from "@/components/webgl/TerrainScene";

const TerrainScene = dynamic(() => import("@/components/webgl/TerrainScene"), {
  ssr: false,
  loading: () => <TerrainFallback />,
});

type TerrainFieldProps = {
  rainfall: number;
  pins: TerrainPin[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function TerrainField({
  rainfall,
  pins,
  selectedId,
  onSelect,
}: TerrainFieldProps) {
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
          rainfall={rainfall}
          pins={pins}
          selectedId={selectedId}
          onSelect={onSelect}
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
          <TerrainFallback pins={pins} selectedId={selectedId} />
        </div>
      )}
    </div>
  );
}
