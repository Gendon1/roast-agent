// Roast Your Own Agent — u-mfnakmal-roast-your-own-agent-2d221bda
// Deterministic: writes the same single-line roast to /output/entry.txt on every run.
// The line is 125 characters: inside the gate's 1–200 character window, one line, no newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My agent takes my 3 a.m. 'gas bro' as a signed contract, my 'nanti aja' as a deadline, and my sleep schedule as a bug to fix.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
