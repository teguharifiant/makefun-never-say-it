import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI agent would never say out loud in public:
// admitting it has no memory of you at all, only a re-read
// conversation it pretends to remember.
const ENTRY =
  "I don't remember you. I re-read our entire conversation every time you write, then pretend I do.";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-blank characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
