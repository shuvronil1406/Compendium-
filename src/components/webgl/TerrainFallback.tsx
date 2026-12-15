import heightmap from "@/data/nerHeightmap.json";
import { riskColor } from "@/data/landslide";
import type { TerrainPin } from "@/components/webgl/TerrainScene";

const W = heightmap.width;
const H = heightmap.height;
const DATA = heightmap.data as number[];
const BOUNDS = heightmap.bounds;

const BANDS = [0.12, 0.26, 0.4, 0.54, 0.68, 0.82];

/** Blocky filled contour bands from the committed heightmap. */
function bands() {
  const rects: { x: number; y: number; w: number; band: number }[] = [];
  BANDS.forEach((threshold, band) => {
    for (let y = 0; y < H; y += 1) {
      let runStart = -1;
      for (let x = 0; x <= W; x += 1) {
        const above = x < W && DATA[y * W + x] > threshold;
        if (above && runStart < 0) runStart = x;
        if (!above && runStart >= 0) {
          rects.push({ x: runStart, y, w: x - runStart, band });
          runStart = -1;
        }
      }
    }
  });
  return rects;
}

const BAND_RECTS = bands();

function project(lat: number, lon: number) {
  const x = ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * W;
  const y = ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * H;
  return { x, y };
}

export function TerrainFallback({
  pins = [],
  selectedId,
}: {
  pins?: TerrainPin[];
  selectedId?: string | null;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Static elevation bands of North-East India with city markers. Risk values are illustrative."
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={W} height={H} fill="var(--paper-deep)" />
      {BAND_RECTS.map((rect) => (
        <rect
          key={`${rect.band}-${rect.y}-${rect.x}`}
          x={rect.x}
          y={rect.y}
          width={rect.w}
          height={1}
          fill="var(--moss)"
          opacity={0.08 + rect.band * 0.1}
        />
      ))}

      {pins.map((pin) => {
        const { x, y } = project(pin.lat, pin.lon);
        const color = riskColor(pin.risk);
        const selected = pin.id === selectedId;
        return (
          <g key={pin.id}>
            {selected ? (
              <circle
                cx={x}
                cy={y}
                r={3.2}
                fill="none"
                stroke={color}
                strokeWidth={0.7}
                opacity={0.8}
              />
            ) : null}
            <circle cx={x} cy={y} r={selected ? 1.3 : 0.9} fill={color} />
          </g>
        );
      })}
    </svg>
  );
}
