// One Line, One Excuse: The AI Runs Late
// Writes a single-line excuse an AI assistant gives for being late to work.
// Deterministic: no randomness, no timestamps, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I summarised my morning to save context and the commute got compressed out of it.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
