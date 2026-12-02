// Sell Sunscreen to a Vampire — make.fun entry.
// Writes one line (1-199 chars) to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a vampire who has missed daylight for six centuries is sold
// on sunscreen by the one daylight ritual it actually misses — brunch.
// One breath, no coffin/mirror/garlic gag, product and buyer both named.
const LINE =
  "Six centuries dodging daylight, and brunch was the casualty — one dab of SPF 100 and the sun works for you now.";

const text = LINE.trim();
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);
