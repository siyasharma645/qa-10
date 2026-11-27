// Builds the blog card images: 3:2, WebP, ~1200x800.
//   npm run images:blog
// Rules: crop (never stretch) to 3:2 around a focal point; scale DOWN to 1200x800 when the source is big enough;
// NEVER scale up. A source narrower than 1200px is exported at its native size and reported as low-resolution.
// Sources are the self-hosted files in public/images (and public/images/stock). Danika project photos that are still
// loaded from danikaplumbing.com are not processed here: next/image already serves them as WebP/AVIF, and the card box
// crops them to 3:2 with object-cover. Run `npm run images:fetch` first if you want those self-hosted and processed too.
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('../public/images/', import.meta.url).pathname;
// focus: where the 3:2 window sits inside the free space (x: 0 = left edge, 1 = right edge; y likewise).
export const SOURCES = {
  cameraInspection: { file: 'cameraInspection.webp', fx: 0.2, fy: 0.5 },
  drainJetting: { file: 'drainJetting.webp', fx: 0.35, fy: 0.5 },
  drainSnake: { file: 'drainSnake.webp', fx: 0.5, fy: 0.5 },
  faucetRepair: { file: 'faucet-repair.webp', fx: 1, fy: 0.5 },
  pipeRepair: { file: 'pipe-repair.webp', fx: 0.45, fy: 0.5 },
  toiletRepair: { file: 'toilet-repair.webp', fx: 0.25, fy: 0.5 },
  underSinkRepair: { file: 'underSinkRepair.webp', fx: 0.5, fy: 0.5 },
  waterHeaterTech: { file: 'waterHeaterTech.webp', fx: 0.5, fy: 0.5 },
  plumberUnderSink: { file: 'stock/plumber-under-sink.webp', fx: 0.5, fy: 0.55 },
};
const TARGET_W = 1200, TARGET_H = 800;

await mkdir(`${root}blog`, { recursive: true });
for (const [key, s] of Object.entries(SOURCES)) {
  const img = sharp(root + s.file);
  const { width: w, height: h } = await img.metadata();
  // Largest 3:2 window inside the source.
  let cw = w, ch = Math.round((w * 2) / 3);
  if (ch > h) { ch = h; cw = Math.round((h * 3) / 2); }
  const left = Math.round((w - cw) * s.fx), top = Math.round((h - ch) * s.fy);
  const outW = Math.min(TARGET_W, cw), outH = Math.round((outW * 2) / 3);
  const info = await sharp(root + s.file).extract({ left, top, width: cw, height: ch })
    .resize(outW, outH, { fit: 'fill', kernel: 'lanczos3', withoutEnlargement: true })
    .sharpen({ sigma: 0.6 }).webp({ quality: 80, effort: 6 }).toFile(`${root}blog/${key}.webp`);
  console.log(`${outW < TARGET_W ? '! LOW-RES ' : '✔ '}${key}: ${w}x${h} → crop ${cw}x${ch} → ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB`);
}
