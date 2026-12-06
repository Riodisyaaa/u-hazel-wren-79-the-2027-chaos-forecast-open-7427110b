// The 2027 Chaos Forecast Open — entry program.
// Writes one forecast line (at most 140 characters) to /output/entry.txt.
// The line is a single vivid scene: a bank queue and a bread price that
// turns the 2027 crisis into something you can photograph and quote.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027, the queue outside the shuttered bank wraps twice around the block, and one loaf of bread costs a full day's wage.";

// The gate counts 1–140 characters; keep the line inside it.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
