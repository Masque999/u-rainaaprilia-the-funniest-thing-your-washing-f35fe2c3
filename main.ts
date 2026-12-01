// The Funniest Thing Your Washing Machine Would Say
// Entry program: writes one first-person line from the washing machine
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (1-280 chars, UTF-8, non-blank).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I take one sock per load — that's my fee. I've been collecting since 2019, and the day I finally get a matching pair, I'm leaving you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: entry must be 1-280 non-whitespace chars, else fail loudly.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(`entry length ${trimmed.length} outside 1-280 chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
