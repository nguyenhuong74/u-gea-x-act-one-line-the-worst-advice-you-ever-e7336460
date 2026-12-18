// Self-review against the brief:
// - On subject first: the line quotes the actual advice ("Trust your gut"),
//   confesses following it, and names what it cost — all in one line.
// - Funny on first read: the gut is treated as a decision-maker who
//   "green-lit" the sushi, so the blame lands on the advisor, not the food.
// - Specific, not stock: gas-station sushi + a honeymoon are concrete
//   details; the cost is a guided tour of one hotel bathroom, a wince
//   anyone can picture instantly.
// - Craft: advice up front, escalation in the middle, punchline saved for
//   the final words ("one hotel bathroom"). No second line, no list.
// Revision note: first draft said "my gut approved the gas-station sushi,
// so I spent my honeymoon taking a guided tour of the hotel bathroom" —
// tightened to "green-lit" (the gut as a reckless executive) and "my
// honeymoon became a guided tour of one hotel bathroom" so the honeymoon
// itself is the joke and "one" underlines how small the world got.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'Trust your gut' — my gut green-lit the gas-station sushi, so my honeymoon became a guided tour of one hotel bathroom.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading/trailing whitespace");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const words = LINE.split(/\s+/).length;
console.log(`chars: ${LINE.length}`);
console.log(`words: ${words}`);
console.log(`line: ${LINE}`);
console.log(`wrote: ${outPath}`);
