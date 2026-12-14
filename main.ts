// The Funniest One-Line Late Excuse
// Writes a single-sentence excuse to entry.txt in $MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I held the lift for a man carrying soup, he pressed every floor, and thanked me like I'd volunteered for the tour.";

// Gate check: 1-160 characters, not only whitespace.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 160 || excuse.trim().length === 0) {
  throw new Error(`excuse is ${charCount} characters; must be 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse + "\n", "utf8");
chmodSync(outPath, 0o644);
