import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "He quit his job to 'follow his passion,' which is eating noodles at 4 a.m. while I sleep in his chair. Two stars.";

// Gate: entry.txt must be 1–199 UTF-8 characters, not only whitespace, single line.
const chars = [...entry].length;
if (chars < 1 || chars > 199 || entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error(`entry must be 1-199 chars, single line, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
