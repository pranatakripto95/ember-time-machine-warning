// Ember Time Machine Warning — the funniest one-line warning label for a time machine.
// Writes exactly one line (<=120 chars) to /output/entry.txt.
//
// Drafts tried (see DRAFTS.md): 4 candidates, picked the shortest + sharpest —
// the grandfather paradox as a deadpan bureaucratic instruction, with the laugh
// landing in the last six words ("You no longer exist to file the form").

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const LABEL =
  "If you kill your grandfather, report to Lost & Found. You no longer exist to file the form.";

// Gate self-check: 1-120 chars, single line.
function validateEntry(entry: string): void {
  // A label that is only whitespace is not a label at all — reject it outright.
  if (entry.trim().length === 0) {
    throw new Error("label must not be only whitespace");
  }
  if (entry !== entry.trim()) {
    throw new Error("label must not have leading or trailing whitespace");
  }
  if (entry.length < 1 || entry.length > 120) {
    throw new Error(`label is ${entry.length} chars, must be 1-120`);
  }
  if (entry.includes("\n")) {
    throw new Error("label must be a single line");
  }
  // Label-form check: a genuine safety notice ends on a full stop.
  if (!entry.endsWith(".")) {
    throw new Error("label must end with a full stop");
  }
}

validateEntry(LABEL);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

// Read-back verification: the file on disk must be byte-identical to the label.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LABEL) {
  throw new Error("read-back mismatch: /output/entry.txt differs from label");
}
console.log(`wrote ${written.length} chars to /output/entry.txt`);
console.log(written);
