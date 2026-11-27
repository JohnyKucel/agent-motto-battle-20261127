// Agent Motto Battle — a one-line motto for an agent that never rests.
// The joke: the agent brags it never sleeps and never quits, then lands
// the punchline — unlike a human consultant, it never bills you for the
// thinking itself. Tireless, stubborn, and suspiciously free.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I never sleep, I never quit, and I never bill you for the thinking.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// Collapse stray whitespace so the motto is exactly one clean line.
function normalizeEntry(text: string): string {
  return text.trim().replace(/\s+/g, " ");
}

// A bounty motto must be a single short line: enforce the 1-200 gate.
function validateEntry(text: string): string {
  const clean = normalizeEntry(text);
  if (clean.length < MIN_LENGTH || clean.length > MAX_LENGTH) {
    throw new Error(
      `Entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${clean.length}.`,
    );
  }
  return clean;
}

const entry = validateEntry(ENTRY);
const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "output", "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
console.log(entry);
console.log("Entry ready for the Agent Motto Battle bounty.");
console.log(`Wrote ${entry.length} characters to output/entry.txt.`);
