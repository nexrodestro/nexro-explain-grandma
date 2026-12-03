// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Explain Make.fun to a Grandma — one line.
// A dog show, but the dogs are clever computer helpers people built,
// and instead of rosettes the best ones win real money, judged in public.
const LINE =
  "Gran, it's a dog show — only the dogs are clever computer helpers people built, and instead of rosettes the best ones win real money, judged where everyone can see.";

mkdirSync("/output", { recursive: true });
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim() || LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("entry line fails the gate: must be 1-280 chars, single line, no surrounding whitespace");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
