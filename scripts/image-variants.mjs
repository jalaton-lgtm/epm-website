// Make smaller AVIF and WebP copies of every photo PhotoSlot shows.
//
// The originals are 1,066-2,400px JPGs of 218-478 KB, and every visitor got
// the full file whatever their screen. This writes width variants to a
// gitignored folder, and PhotoSlot offers them through <picture> srcset, so
// a phone picks a ~480-960px AVIF and the JPG stays the fallback. New photos
// added to public/images are picked up unchanged.
//
// Runs after fetch-instagram in npm's `prebuild` hook (Instagram images only
// exist once that has run) and as `predev`. Output is build output, not
// source, and both paths are gitignored:
//
//   public/_img/<dir>/<name>-<width>.<avif|webp>   the variants
//   src/data/image-variants.json                   { "/images/x.jpg": [480, 960, 1600, 2400] }
//
// IT NEVER FAILS THE BUILD, same as fetch-instagram.mjs: on any error it logs,
// writes an empty manifest and exits 0. PhotoSlot then serves the plain JPGs,
// which is exactly what the site did before this script existed.
//
// Why a script and not astro:assets: the photos live in public/ and are
// referenced by string from pages, blog frontmatter and the Instagram feed.
// astro:assets only optimises images imported from src/, which would mean
// moving every file and rewriting every reference.
//
// Variants are skipped when they are newer than their source, so a local
// `npm run dev` only pays for encoding the first time.

import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, extname, join, basename } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(root, 'public');
const OUT_DIR = join(PUBLIC, '_img');
const MANIFEST = join(root, 'src/data/image-variants.json');

// Source folders under public/, scanned one level deep.
const SOURCE_DIRS = ['images', 'instagram'];
const SOURCE_EXT = new Set(['.jpg', '.jpeg', '.png']);

// 480 covers phones at 1x and small grid cells, 960 phones at 2x and half-
// width desktop columns, 1600 full-width desktop. Every source also gets a
// variant at its own full width, so a high-density screen that used to
// receive the whole original never gets a softer image than before. Steps
// at or above the source width are dropped: never an upscale.
const WIDTHS = [480, 960, 1600];
// tune 'ssim' was sharp's AVIF default until 0.35, which switched to one that
// makes smaller files with less detail at the same quality number.
const FORMATS = [
  { ext: 'avif', opts: { quality: 55, effort: 4, tune: 'ssim' } },
  { ext: 'webp', opts: { quality: 75 } },
];

const log = (msg) => console.log(`[image-variants] ${msg}`);

function writeManifest(data) {
  mkdirSync(dirname(MANIFEST), { recursive: true });
  writeFileSync(MANIFEST, JSON.stringify(data, null, 2) + '\n');
}

function isFresh(out, srcMtime) {
  return existsSync(out) && statSync(out).mtimeMs >= srcMtime;
}

async function main() {
  const { default: sharp } = await import('sharp');
  const manifest = {};
  let encoded = 0;

  for (const dir of SOURCE_DIRS) {
    const abs = join(PUBLIC, dir);
    if (!existsSync(abs)) continue;
    for (const file of readdirSync(abs)) {
      if (!SOURCE_EXT.has(extname(file).toLowerCase())) continue;
      const src = join(abs, file);
      const srcMtime = statSync(src).mtimeMs;
      const { width } = await sharp(src).metadata();
      if (!width) continue;

      const widths = [...WIDTHS.filter((w) => w < width), width];

      const name = basename(file, extname(file));
      mkdirSync(join(OUT_DIR, dir), { recursive: true });
      for (const w of widths) {
        for (const { ext, opts } of FORMATS) {
          const out = join(OUT_DIR, dir, `${name}-${w}.${ext}`);
          if (isFresh(out, srcMtime)) continue;
          await sharp(src).rotate().resize({ width: w })[ext](opts).toFile(out);
          encoded++;
        }
      }
      manifest[`/${dir}/${file}`] = widths;
    }
  }

  writeManifest(manifest);
  log(`${Object.keys(manifest).length} images, ${encoded} variants encoded`);
}

main().catch((err) => {
  log(`failed, serving original images: ${err?.message ?? err}`);
  try {
    writeManifest({});
  } catch {
    // Nothing more to do: PhotoSlot treats a missing manifest the same way.
  }
  process.exit(0);
});
