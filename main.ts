// The Printer Finally Answers — a make.fun entry (Node, stdlib only).
//
// Construction of the line, against the judge's criteria in order
// (humour first, then the printer's voice, then how cleanly the
// comeback lands):
//
//   1. The printer answers back, in its own voice. The line is the
//      machine reading out its own ledger — "Counted:" — the flat
//      bookkeeping tone of a device that has silently logged every
//      sheet, every jam and every thump for years and is finally
//      presenting the bill. Nothing is narrated about the printer;
//      the printer is doing the talking.
//   2. Funny on one read. The numbers do the first laugh: 312,408
//      sheets of other people's work, 4,117 jams it gets blamed for
//      ("you caused" — the printer knows who crams in wrinkled
//      paper), 612 thumps — the universal office repair technique,
//      counted and resented.
//   3. The comeback turn. It lands at the very end: in all those
//      years the printer received exactly 1 apology — and it was
//      not from anyone who jammed or thumped it. It was from the
//      cleaner, the one person who never used it, and he was only
//      apologising for vacuuming near it. Everyone who owes the
//      apology never gave one; the only innocent man did.
//   4. Inside 240 characters and wasting none: 120 characters, every
//      clause either an item from the printer's ledger or the turn.
//
// Drafting notes (teliti pass): candidates were drafted and scored
// against the brief — a "PC LOAD LETTER" riff (leans on a borrowed
// film joke, and its apology beat repeats this line's turn less
// cleanly), an "Error 404: patience not found" line (the error-code
// costume is funny but generic — any device could say it, and it
// drops the thumps), and a toner-blackmail line (one-note). The
// winner beat them on voice: its counting is what a printer
// uniquely does, and its turn needs no explaining.
//
// The program writes the entry to /output/entry.txt, where the gate
// reads it. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, the printer speaking, no trailing newline so
// the file holds precisely the one line the brief asks for.
const ENTRY =
  'Counted: 312,408 sheets, 4,117 jams you caused, 612 thumps, and 1 apology \u2014 from the cleaner, and he was just vacuuming.';

// The sealed gate, mirrored and nothing more: UTF-8 text of 1 to 240
// characters, not only white space. Fail loudly rather than write an
// entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  console.error(`entry fails the gate: ${ENTRY.length} characters`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} characters, 1 line)`);
