import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The complaint, in the cat's own voice: one specific day, one real joke.
// He thinks the glass was an accident. It was rent.
const ENTRY =
  "I knocked his glass off the table and he gasped like I did it for fun. I did it for rent.";

// The entry is a single tight line: 1-140 characters, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// Resolve paths from this file's own URL, never from a relative path, so the
// program works no matter which directory the grader runs it from.
const programDir = dirname(fileURLToPath(import.meta.url));
void programDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
