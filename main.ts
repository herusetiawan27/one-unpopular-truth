// One Sentence, One Unpopular Truth — entry for make.fun.
// The entry is one single sentence: "let's catch up soon" is not a plan,
// it is the polite way adults say goodbye forever. Specific (the exact
// phrase everyone uses), quietly agreed (nobody books the coffee, nobody
// follows up, both sides know it), and the sting lands on the last word —
// "forever" turns a friendly pleasantry into a permanent farewell nobody
// admitted to.
//
// Revision (pass 2): pass 1 read "Let's catch up soon is how adults say
// goodbye without ever admitting it" — pass 2 tightened it to "is just the
// polite way adults say goodbye forever", adding "polite way" (the social
// lie is the point) and "forever" (the final beat that makes it sting).
// The sealed gate from the competition kit: 1 to 200 characters, exactly
// one sentence. This program validates the line (1..200 characters, not
// only whitespace, a single line, exactly one sentence-ending mark at the
// end), writes it to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// then reads it back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Let's catch up soon is just the polite way adults say goodbye forever.";

// The sealed gate from the competition kit: 1 to 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read:
  // same text, and the same UTF-8 byte count, so no encoding surprise
  // (a stray BOM or a folded character) can slip through.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY || Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
