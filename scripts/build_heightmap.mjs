/**
 * One-off build script: download public Terrarium elevation tiles for the
 * North-East India bounding box, crop, downsample, and commit a tiny heightmap.
 *
 * Source: AWS Open Data "Terrain Tiles" (Terrarium PNG, SRTM-derived).
 * https://registry.opendata.aws/terrain-tiles/
 *
 * Run: node scripts/build_heightmap.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ZOOM = 6;
const BOUNDS = { west: 90.7, east: 95.0, south: 22.8, north: 27.9 };
const OUT_W = 96;
const OUT_H = 64;

const lonToX = (lon) => ((lon + 180) / 360) * 2 ** ZOOM;
const latToY = (lat) => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** ZOOM;
};

const x0 = Math.floor(lonToX(BOUNDS.west));
const x1 = Math.floor(lonToX(BOUNDS.east));
const y0 = Math.floor(latToY(BOUNDS.north));
const y1 = Math.floor(latToY(BOUNDS.south));
const tilesW = x1 - x0 + 1;
const tilesH = y1 - y0 + 1;
const W = tilesW * 256;
const H = tilesH * 256;
const composite = new Float32Array(W * H);

for (let ty = y0; ty <= y1; ty += 1) {
  for (let tx = x0; tx <= x1; tx += 1) {
    const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${ZOOM}/${tx}/${ty}.png`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    const { data, info } = await sharp(buffer)
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    if (info.width !== 256 || info.height !== 256) {
      throw new Error(`Unexpected tile size ${info.width}x${info.height}`);
    }
    const ox = (tx - x0) * 256;
    const oy = (ty - y0) * 256;
    for (let y = 0; y < 256; y += 1) {
      for (let x = 0; x < 256; x += 1) {
        const i = (y * 256 + x) * info.channels;
        const elevation = data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768;
        composite[(oy + y) * W + ox + x] = elevation;
      }
    }
    console.log(`tile ${tx}/${ty}`);
  }
}

// Crop in pixel space, then sample a small grid.
const cropLeft = lonToX(BOUNDS.west) * 256 - x0 * 256;
const cropRight = lonToX(BOUNDS.east) * 256 - x0 * 256;
const cropTop = latToY(BOUNDS.north) * 256 - y0 * 256;
const cropBottom = latToY(BOUNDS.south) * 256 - y0 * 256;

function sample(u, v) {
  const x = cropLeft + u * (cropRight - cropLeft);
  const y = cropTop + v * (cropBottom - cropTop);
  const xi = Math.max(0, Math.min(W - 1, Math.round(x)));
  const yi = Math.max(0, Math.min(H - 1, Math.round(y)));
  return composite[yi * W + xi];
}

const values = [];
let min = Infinity;
let max = -Infinity;
let compositeMin = Infinity;
let compositeMax = -Infinity;
for (let i = 0; i < composite.length; i += 1) {
  compositeMin = Math.min(compositeMin, composite[i]);
  compositeMax = Math.max(compositeMax, composite[i]);
}
console.log("composite", compositeMin, compositeMax, "crop", cropLeft, cropRight, cropTop, cropBottom);
for (let y = 0; y < OUT_H; y += 1) {
  for (let x = 0; x < OUT_W; x += 1) {
    const elevation = sample(x / (OUT_W - 1), y / (OUT_H - 1));
    min = Math.min(min, elevation);
    max = Math.max(max, elevation);
    values.push(elevation);
  }
}

const data = values.map((value) => Math.round(((value - min) / (max - min)) * 1000) / 1000);
const payload = {
  source: "AWS Terrain Tiles (Terrarium, SRTM-derived), zoom 6",
  note: "Downsampled for the Landslide section. Heights normalised 0-1.",
  bounds: BOUNDS,
  width: OUT_W,
  height: OUT_H,
  minElevation: Math.round(min),
  maxElevation: Math.round(max),
  data,
};

const out = path.join(process.cwd(), "src", "data", "nerHeightmap.json");
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, JSON.stringify(payload));
console.log(
  `wrote ${out}  ${OUT_W}x${OUT_H}  ${min.toFixed(0)}-${max.toFixed(0)} m  ${(JSON.stringify(payload).length / 1024).toFixed(1)} KB`,
);
