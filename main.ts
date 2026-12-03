// Late Line, Big Laugh — make.fun bounty
// u-adzinsyariif-late-line-big-laugh-5cda898d
//
// One short line: the funniest excuse for being late to work.
// The program is deterministic: it always writes the same line, no
// randomness, no clock, no network, no input files. It writes exactly
// one line to /output/entry.txt with no trailing newline, inside the
// competition's 1-140 character gate.
//
// REVISION (2026-12-03, reviser session): the first version said
// "I left the house at 8, arrived at 9, and the hour in between is
// under NDA." — but a one-hour commute is plausible, so the line never
// actually established lateness and the twist floated. The revised
// line pins the lateness down first (a 20-minute commute taking 80),
// so the NDA twist now lands on an hour that is unambiguously missing.
// Same punchline, sharper setup: on-subject, fresher, tighter, and
// still straight-faced enough that a boss could actually hear it.

import { mkdirSync, writeFileSync } from "node:fs";

// Setup states the normal commute, then the impossible one; the twist
// classifies the missing hour instead of explaining it.
const SETUP = "My commute takes 20 minutes. Today it took 80.";
const TWIST = "The extra hour is under NDA.";

const LINE = `${SETUP} ${TWIST}`;

// Self-check the competition gate before writing: 1-140 UTF-8 chars,
// not only whitespace. Fails loudly instead of submitting an invalid
// entry if a future edit ever pushes the line out of the gate.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error("entry line violates the 1-140 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
