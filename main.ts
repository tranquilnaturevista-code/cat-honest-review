// One Line Only: Your Cat's Honest Review of You — one line that
// reviews the cat's human, written to entry.txt and nothing else,
// with no trailing newline.
//
// Candidates considered against the judge's brief (cat reviewing its
// person, twist, one concrete feline detail, tight single line, past
// the can-opener and empty-bowl material):
//   - a warm lap and prompt meals, spoiled by the human moving the
//     ankle being hunted under the duvet at 3am (true, thinner twist)
//   - the laptop as a fine bed, ruined by typing underneath the cat
//     and calling it work (concrete, a familiar laptop-bed angle)
//   - the human reviewed as the trained pet: house-trained, opens
//     doors on command, and presents a bare ankle nightly (the
//     verdict flips who owns whom, and the ankle does the work)
// The last line wins: the five-star rating sets up praise, then each
// clause reveals the human is staff, and the bare ankle under the
// duvet is the one concrete detail the whole review hangs on.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is built from its beats so each stays readable; joined
// with spaces they form the one line.
const VERDICT = "Five stars for my human:";
const SERVICE = "house-trained, opens doors on command,";
const PUNCHLINE = "and presents one bare ankle under the duvet nightly.";
const ENTRY = `${VERDICT} ${SERVICE} ${PUNCHLINE}`;

// The competition gate: 1-120 UTF-8 characters, exactly one line,
// and more than blank space.
function assertSingleLine(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters long, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain more than whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject any other control character too: a tab or escape byte
  // would break the one-line file even without a newline.
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

assertSingleLine(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

// Read it back to prove the file holds exactly that line.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not hold exactly the entry line");
}
