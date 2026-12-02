#!/usr/bin/env node
/*
 * Post-build step for the static export (STATIC_EXPORT=1).
 *
 * The site is a single static page: every element is server-rendered and the only
 * interactivity (hero video, lightbox) is handled by public/sites/whynot/site.js.
 * The Next.js/React client runtime and the inline RSC payload are therefore never
 * needed in the browser, so this removes them from the exported HTML
 * (~150 KB of JS and ~100 KB of inline payload per page).
 */
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

if (process.env.STATIC_EXPORT !== "1") process.exit(0);

const outDir = process.argv[2] || "out";
const KEEP = /type="application\/(ld\+)?json"|\/sites\/whynot\/site\.js/;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])),
  );
  return files.flat();
}

const files = await walk(outDir);
let before = 0;
let after = 0;
for (const file of files) {
  // RSC payloads are only fetched by the client router, which is no longer shipped.
  if (/(^|\/)(__next\.[^/]*|index)\.txt$/.test(file) || /\/__next\.[^/]+\.txt$/.test(file)) {
    await rm(file);
    continue;
  }
  if (!file.endsWith(".html")) continue;
  const html = await readFile(file, "utf8");
  const out = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (tag) => (KEEP.test(tag.slice(0, tag.indexOf(">") + 1)) ? tag : ""))
    .replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "")
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*\/?>/g, "");
  before += html.length;
  after += out.length;
  await writeFile(file, out);
}
await rm(join(outDir, "_next/static/chunks"), { recursive: true, force: true }).catch(() => {});
console.log(`strip-next-runtime: HTML ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
