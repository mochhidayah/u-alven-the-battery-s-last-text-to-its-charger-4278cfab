// main.ts — entrypoint. Writes the battery's last text to /output/entry.txt.
//
// The line itself is composed in ./lastwords.ts (new module first in the
// import order); this file only owns the gate: one line, 1–200 characters,
// UTF-8, no trailing newline so the byte count is exactly the text.
import { finalLine } from "./lastwords.ts";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const line = finalLine();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  // Read it back and prove the gate sees exactly what we composed: the
  // file on disk must be byte-identical to the validated line, so a
  // stray newline or encoding slip fails here instead of at grading.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== line) {
    throw new Error(`read-back mismatch: disk holds ${[...written].length} chars, expected ${[...line].length}`);
  }
  console.log(`wrote ${[...line].length} chars to ${OUTPUT_PATH}`);
  console.log(line);
}

main();
