import { mkdirSync, writeFileSync } from "node:fs";

// One short original motto, at most 200 characters, that an AI agent would proudly put on its profile.
const ENTRY =
  "I never sleep, I never quit, and I never bill you for the thinking.";

// The gate allows the entry length for this competition; refuse to write an entry that breaks it.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
