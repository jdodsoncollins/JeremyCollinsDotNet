#!/usr/bin/env node
// Refresh App Store screenshots and icons for the apps listed in
// lib/app-store-media.json. Uses the public iTunes lookup API, downloads each
// iPhone screenshot as Apple's own WebP rendition, writes it to public/apps,
// and rewrites the JSON with cache-busting hashes and the new source URLs.
//
//   node scripts/refresh-app-store-media.mjs [--width 1206]
import { createHash } from "node:crypto";
import { readFile, writeFile, unlink, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const jsonPath = path.join(root, "lib/app-store-media.json");
const outDir = path.join(root, "public/apps");
const widthArg = process.argv.indexOf("--width");
const shotWidth = widthArg > -1 ? Number(process.argv[widthArg + 1]) : 1206;
const maxBytes = 200 * 1024;

// File prefix in public/apps for each key in app-store-media.json.
const prefixes = {
  codable: "codable",
  taktung: "taktung",
  tabforge: "tabforge",
  paperAndGrain: "paper",
};

const media = JSON.parse(await readFile(jsonPath, "utf8"));
const ids = Object.fromEntries(
  Object.entries(media).map(([key, app]) => [app.appStore.match(/id(\d+)/)[1], key]),
);

const lookup = await fetch(
  `https://itunes.apple.com/lookup?id=${Object.keys(ids).join(",")}&country=us&entity=software`,
).then((r) => r.json());

// Lookup URLs end in "/320x480bb.jpg"; mzstatic renders any size/format we ask for.
const rendition = (url, w, h) => url.replace(/\/[^/]+$/, `/${w}x${h}bb.webp`);

function webpSize(buf) {
  // VP8X header carries canvas size; fall back to VP8/VP8L.
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (chunk === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (chunk === "VP8L") {
    const b = buf.readUInt32LE(21);
    return [1 + (b & 0x3fff), 1 + ((b >> 14) & 0x3fff)];
  }
  throw new Error("Not a WebP file");
}

async function download(url, file) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(path.join(outDir, file), buf);
  const [width, height] = webpSize(buf);
  if (buf.length > maxBytes) console.warn(`  ! ${file} is ${(buf.length / 1024).toFixed(0)} KB`);
  const v = createHash("sha1").update(buf).digest("hex").slice(0, 10);
  return { src: `/apps/${file}?v=${v}`, source: url, width, height };
}

const today = new Date().toISOString().slice(0, 10);
for (const result of lookup.results) {
  const key = ids[String(result.trackId)];
  if (!key) continue;
  const prefix = prefixes[key];
  console.log(`${key} ${result.version}: ${result.screenshotUrls.length} screenshots`);

  const height = Math.round((shotWidth * 2622) / 1206);
  const screenshots = [];
  for (const [i, url] of result.screenshotUrls.entries()) {
    screenshots.push(await download(rendition(url, shotWidth, height), `${prefix}-${i + 1}.webp`));
  }
  const iconUrl = rendition(result.artworkUrl512, 512, 512);
  const icon = await download(iconUrl, `${prefix}-icon.webp`);

  // Remove numbered screenshots beyond the new count.
  for (const f of await readdir(outDir)) {
    const m = f.match(new RegExp(`^${prefix}-(\\d+)\\.webp$`));
    if (m && Number(m[1]) > screenshots.length) await unlink(path.join(outDir, f));
  }

  media[key] = { ...media[key], version: result.version, checkedAt: today, icon, screenshots };
}

await writeFile(jsonPath, `${JSON.stringify(media, null, 2)}\n`);
console.log("Updated", path.relative(root, jsonPath));
