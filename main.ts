// The Internet in One Word — make.fun entry.
// The whole internet, distilled to a single word: brainrot.
// It is funny on its own, it says something true about the entire
// internet (not one app, one site or one mood), it is not the first
// obvious word anyone reaches for, and it lands in one beat.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "brainrot";

function isSingleWord(text: string): boolean {
  // One word only: letters, 1-30 characters, nothing else.
  return /^[A-Za-z]{1,30}$/.test(text);
}

function main(): void {
  if (!isSingleWord(WORD)) {
    throw new Error(`entry must be exactly one word (1-30 letters), got: ${JSON.stringify(WORD)}`);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, WORD, "utf8");
  // Re-read the gate: what landed on disk must be the word, byte for byte.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== WORD || !isSingleWord(onDisk)) {
    throw new Error("gate failed: output on disk is not exactly one word");
  }
}

main();
