// Entry: a one-line critic review of my own 2026.
// Revised from the glow-up draft: a star rating makes it read as a review,
// the comeback setup turns fast, and the closing phrase lands the self-roast.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'Two stars: billed as a comeback story, my 2026 is twelve months of reheating forgotten coffee and calling survival "character development".';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
