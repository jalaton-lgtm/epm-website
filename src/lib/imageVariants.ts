// Width variants for PhotoSlot, from src/data/image-variants.json.
//
// That file is gitignored build output from scripts/image-variants.mjs, so it
// is read with node:fs behind existsSync rather than imported (same reason as
// lib/instagram.ts: an import of a missing file would fail the build).
// Missing, unreadable or no entry for a path → null, and PhotoSlot serves the
// original image alone.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

let cache: Record<string, number[]> | undefined;

function manifest(): Record<string, number[]> {
  if (cache) return cache;
  const file = join(process.cwd(), 'src/data/image-variants.json');
  try {
    cache = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  } catch {
    cache = {};
  }
  return cache!;
}

/** srcset strings for an image under public/, or null when none were made. */
export function variantsFor(src: string): { avif: string; webp: string } | null {
  const widths = manifest()[src];
  if (!Array.isArray(widths) || widths.length === 0) return null;
  // "/images/hero.jpg" → "/_img/images/hero"
  const stem = '/_img' + src.replace(/\.[^./]+$/, '');
  const set = (ext: string) => widths.map((w) => `${stem}-${w}.${ext} ${w}w`).join(', ');
  return { avif: set('avif'), webp: set('webp') };
}
