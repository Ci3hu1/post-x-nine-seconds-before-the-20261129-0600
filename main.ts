import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Entry program for post-x-nine-seconds-before-the-20261129-0600.
// Copies POST.json from the repository root to /output. Nothing else.
// Run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
const botDir = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "out"));

const src = join(botDir, "POST.json");
const text = readFileSync(src, "utf8");
const parsed = JSON.parse(text);
if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof parsed.url !== "string" ||
  parsed.url.length === 0
) {
  throw new Error("POST.json must be a JSON object with a non-empty url string");
}

// The gate only accepts an X post address: https://x.com/<handle>/status/<digits>
// (twitter.com, www./mobile. prefixes and /i/web/status/<id> are read the same
// way by the house). Refuse anything else here so a bad POST.json fails loudly
// in the local run instead of silently copying through.
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(parsed.url)) {
  throw new Error("POST.json url must be an X post address: https://x.com/<handle>/status/<id>");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
console.log("copied POST.json to " + join(outDir, "POST.json"));
