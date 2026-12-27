// Add the Content-Security-Policy header to dist/_headers.
//
// Runs as npm's `postbuild` hook. It reads every built page, fingerprints the
// inline scripts (the `js` class in BaseLayout, the menu, the film button,
// Astro's island loader on /kitchen) and allows exactly those. Editing one
// needs no manual step.
//
// If you embed something from a new site, add its address below, or the
// browser will block it. `astro dev` and `astro preview` do not send this
// header, so check a Cloudflare preview deploy.
//
// IT NEVER FAILS THE BUILD, same as the prebuild scripts: on any error it
// logs, and the site ships with the other headers but no CSP.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const HEADERS = join(DIST, '_headers');
// Cloudflare ignores header lines longer than this.
const MAX_LINE = 2000;

const log = (msg) => console.log(`[csp] ${msg}`);

function inlineScriptHashes() {
  const hashes = new Set();
  for (const file of readdirSync(DIST, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const html = readFileSync(join(DIST, file), 'utf8');
    for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      // External files are covered by their address; JSON-LD is data, not code.
      if (/\ssrc\s*=/i.test(attrs) || /application\/ld\+json/i.test(attrs)) continue;
      hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
    }
  }
  return [...hashes].sort();
}

try {
  const hashes = inlineScriptHashes();
  const policy = [
    "default-src 'self'",
    // cloudflareinsights: the Web Analytics beacon in BaseLayout.
    `script-src 'self' ${hashes.join(' ')} https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "connect-src 'self' https://cloudflareinsights.com",
    // VideoEmbed.astro, after the visitor presses play.
    'frame-src https://www.youtube-nocookie.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

  const line = `  Content-Security-Policy: ${policy}`;
  if (line.length > MAX_LINE) throw new Error(`policy is ${line.length} characters, over ${MAX_LINE}`);

  // public/_headers ends with the /* block, so the line belongs to it.
  const base = readFileSync(HEADERS, 'utf8').trimEnd();
  writeFileSync(HEADERS, `${base}\n${line}\n`);
  log(`allowed ${hashes.length} inline scripts`);
} catch (err) {
  log(`failed, shipping without a Content-Security-Policy: ${err?.message ?? err}`);
}
