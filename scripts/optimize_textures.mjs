/**
 * One-off build script: resize + convert the Studio 2am sampler textures.
 *
 * The source sampler lives in .asset-src (git-ignored). Only the small WebP
 * derivatives are committed. Run with: node scripts/optimize_textures.mjs
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(
  ROOT,
  ".asset-src",
  "Textures",
  "Texture Collection Sampler by Studio 2am",
);
const OUT = path.join(ROOT, "public", "textures");

const JOBS = [
  { from: "FOLDED-02.jpg", to: "paper-folded.webp", width: 1400, quality: 58 },
  { from: "CRAFT-01.jpg", to: "paper-kraft.webp", width: 800, quality: 40 },
  { from: "STAINED-05.jpg", to: "paper-stain.webp", width: 1000, quality: 50 },
  { from: "PACK-ORIG-09.png", to: "plastic.webp", width: 720, quality: 40 },
  { from: "SCOTCH-TRAN-09.png", to: "tape-scotch.webp", width: 220, quality: 45, alpha: true, trim: true },
  { from: "MASKING-TRANS-16.png", to: "tape-masking.webp", width: 220, quality: 45, alpha: true, trim: true },
  { from: "PVC-ORIG-20.png", to: "plastic-clear.webp", width: 800, quality: 48 },
];

await mkdir(OUT, { recursive: true });

for (const job of JOBS) {
  const input = path.join(SRC, job.from);
  const output = path.join(OUT, job.to);
  let pipeline = sharp(input);
  if (job.trim) pipeline = pipeline.trim();
  pipeline = pipeline.resize({ width: job.width, withoutEnlargement: true });
  pipeline = job.alpha
    ? pipeline.webp({ quality: job.quality, alphaQuality: 70, effort: 6 })
    : pipeline.webp({ quality: job.quality, effort: 6 });
  const info = await pipeline.toFile(output);
  console.log(`${job.to}  ${(info.size / 1024).toFixed(1)} KB  ${info.width}x${info.height}`);
}
