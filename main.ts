// The Fridge Texts at 3AM — entry for make.fun
// Writes the one-liner to entry.txt. Gate 1-160 characters (competition.yaml).
// Judge: pairwise; funny, relatable, fresh, tight, fridge texting at 3am.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: setup — opened 4 times since midnight, took nothing;
// reversal — the cheese takes the rejection personally. Countable: 4.
// Verified: 100 chars (62.5% of the 160 gate), check-draft static + --run PASS.
const ENTRY =
  "You opened me 4 times since midnight and took nothing. The cheese is starting to take it personally.";

const MAX_CHARS = 160;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
