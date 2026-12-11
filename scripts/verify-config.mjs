import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

// Quick static verification of critical artifacts & data accuracy
const weddingTs = readFileSync("src/config/wedding.ts", "utf8");
assert.match(weddingTs, /Shaila Agustin Safitri/);
assert.match(weddingTs, /Kevin Adisurya Nugraha/);
assert.match(weddingTs, /Bpk\. Darnawi/);
assert.match(weddingTs, /Ibu Suniti/);
assert.match(weddingTs, /Bpk\. Tomi Hermanto/);
assert.match(weddingTs, /Ibu Ati Nurhayati/);
assert.match(weddingTs, /2026-12-26T08:00:00\+07:00/);
assert.match(weddingTs, /https:\/\/maps\.app\.goo\.gl\/f6HbsQFm85k1mJ7YA/);
assert.match(weddingTs, /https:\/\/maps\.app\.goo\.gl\/2yqhz7Ez4P769ExE9/);
assert.match(weddingTs, /6289616682955/);
assert.match(weddingTs, /1652775416/);
assert.match(weddingTs, /Kevin & Shaila/);

for (const img of [
  "public/images/char-akad.jpg",
  "public/images/char-adat.jpg",
  "public/images/scene-akad.jpg",
  "public/images/scene-pendopo.jpg",
  "public/images/og-banner.jpg",
]) {
  assert.ok(existsSync(img), `Missing image asset: ${img}`);
}

console.log("All config & image asset assertions passed.");
