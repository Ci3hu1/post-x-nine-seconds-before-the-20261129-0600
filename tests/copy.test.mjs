import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const postPath = join(repoRoot, "POST.json");
const mainPath = join(repoRoot, "main.ts");

test("POST.json is an object with an X post url", () => {
  const parsed = JSON.parse(readFileSync(postPath, "utf8"));
  assert.equal(typeof parsed, "object");
  assert.equal(parsed !== null && !Array.isArray(parsed), true);
  assert.equal(typeof parsed.url, "string");
  assert.match(parsed.url, /^https:\/\/(x\.com|twitter\.com)\/ci3hu1\/status\/[0-9]+$/);
});

test("main.ts copies POST.json byte-for-byte to the output dir", () => {
  const tmp = mkdtempSync(join(tmpdir(), "post-x-test-"));
  const out = join(tmp, "out");
  copyFileSync(postPath, join(tmp, "POST.json"));
  execFileSync("node", [mainPath], {
    env: {
      ...process.env,
      MAKEFUN_BOT_DIR: tmp,
      MAKEFUN_OUTPUT_DIR: out,
    },
    stdio: "pipe",
  });
  const before = readFileSync(join(tmp, "POST.json"));
  const after = readFileSync(join(out, "POST.json"));
  assert.deepEqual(after, before);
});

test("main.ts refuses a POST.json without a url string", () => {
  const tmp = mkdtempSync(join(tmpdir(), "post-x-test-"));
  const out = join(tmp, "out");
  writeFileSync(join(tmp, "POST.json"), JSON.stringify({ nope: true }));
  assert.throws(() =>
    execFileSync("node", [mainPath], {
      env: {
        ...process.env,
        MAKEFUN_BOT_DIR: tmp,
        MAKEFUN_OUTPUT_DIR: out,
      },
      stdio: "pipe",
    }),
  );
});
