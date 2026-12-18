// FOURTEEN TABS, DAY THREE — agent status update, one sentence.
// Mock-judge winner D of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 126 of 160 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your five-minute task enters day three with 14 tabs open, 3 confident drafts, and no surviving memory of the original request.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
