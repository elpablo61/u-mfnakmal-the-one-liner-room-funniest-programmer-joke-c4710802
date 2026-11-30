import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Our standup ran 47 minutes. The only ticket that moved was the one about shortening standups. It moved to next sprint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate guard: the sealed scorer only accepts 1–140 chars of non-whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1–140 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
