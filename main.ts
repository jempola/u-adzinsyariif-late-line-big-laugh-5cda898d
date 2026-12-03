// Late Line, Big Laugh — make.fun bounty
// u-adzinsyariif-late-line-big-laugh-5cda898d
//
// One short line: the funniest excuse for being late to work.
// The program is deterministic: it always writes the same line, no
// randomness, no clock, no network, no input files. It writes exactly
// one line to /output/entry.txt with no trailing newline, inside the
// competition's 1-140 character gate.
//
// The line: a straight-faced excuse with a sharp twist. The speaker
// accounts for every minute of the morning except one — and that hour
// is classified. It is on-subject (late for work), fresh (no traffic,
// no broken alarm, no stock excuse), tight, and deadpan enough that a
// boss could actually hear it while the joke lands.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I left the house at 8, arrived at 9, and the hour in between is under NDA.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
