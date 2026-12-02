// Late Again: Funniest One-Line Excuse
// Deterministic entry: writes one fixed excuse line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — I locked myself in the bathroom and my toddler let me out for two biscuits.";

const FALLBACK =
  "Sorry I'm late — my toddler locked me in the bathroom and charged me two biscuits.";

const excuseLen = [...EXCUSE].length;
const isValid =
  excuseLen >= 1 &&
  excuseLen <= 159 &&
  EXCUSE.trim().length > 0 &&
  !EXCUSE.includes("\n") &&
  !EXCUSE.includes("\r");
const output = isValid ? EXCUSE : FALLBACK;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", output + "\n", "utf8");
