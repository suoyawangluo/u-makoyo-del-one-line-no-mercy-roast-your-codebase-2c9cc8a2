import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Codebase
// The entry: one line, 1-180 chars, names a specific mess and lands the joke.
const ENTRY =
  "Our 4,000-line utils.js has exactly one comment — 'do not touch' — and the whole company obeys it like a restraining order.";

// Gate self-check: 1-180 chars, single line, not only whitespace.
// Counted in characters, as the gate counts entry.txt (UTF-8 text).
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry length ${ENTRY.length} outside 1-180`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
