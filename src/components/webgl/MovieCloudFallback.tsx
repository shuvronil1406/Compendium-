"use client";

import { useMemo, useState } from "react";
import { UNSCROLL_EDGES, UNSCROLL_NODES } from "@/data/unscrollGraph";

export function MovieCloudFallback() {
  const [activeId, setActiveId] = useState<number>(27205);

  const nodeMap = useMemo(
    () => new Map(UNSCROLL_NODES.map((node) => [node.id, node])),
    [],
  );

  const neighborIds = useMemo(() => {
    const set = new Set<number>([activeId]);
    UNSCROLL_EDGES.forEach((edge) => {
      if (edge.from === activeId) set.add(edge.to);
      if (edge.to === activeId) set.add(edge.from);
    });
    return set;
  }, [activeId]);

  const activeNode = nodeMap.get(activeId) ?? UNSCROLL_NODES[0];

  return (
    <div className="relative h-full w-full bg-paper-deep/60 p-3">
      <svg
        viewBox="0 0 560 340"
        role="img"
        aria-label="2D taste cluster map of 28 films from Unscroll fixtures."
        className="h-full w-full"
      >
        <g strokeWidth="1">
          {UNSCROLL_EDGES.map((edge) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const linked = edge.from === activeId || edge.to === activeId;
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={a.fallbackPos[0]}
                y1={a.fallbackPos[1]}
                x2={b.fallbackPos[0]}
                y2={b.fallbackPos[1]}
                stroke={linked ? "var(--moss)" : "var(--rule-strong)"}
                opacity={linked ? 0.85 : 0.35}
              />
            );
          })}
        </g>

        <g>
          {UNSCROLL_NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isNeighbor = neighborIds.has(node.id);
            return (
              <g
                key={node.id}
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={node.fallbackPos[0]}
                  cy={node.fallbackPos[1]}
                  r={isSelected ? 7.5 : isNeighbor ? 5.2 : 3.8}
                  fill={
                    isSelected
                      ? "var(--signal)"
                      : isNeighbor
                        ? "var(--moss)"
                        : "var(--contour)"
                  }
                  opacity={isNeighbor ? 1 : 0.45}
                />
              </g>
            );
          })}
        </g>
      </svg>

      <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-2 text-xs">
        <span className="font-medium text-ink">
          {activeNode.title}
          <span className="ml-2 font-normal text-muted">
            · {activeNode.clusterLabel}
          </span>
        </span>
        <span className="coord">{neighborIds.size - 1} nearest links</span>
      </div>
    </div>
  );
}
