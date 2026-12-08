// Deterministic fictional memecoin pitch, revised for the transcript gate.
// No network, randomness, clock, or input is used; the pitch never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Introducing $LASTSEEN, the first coin backed entirely by messages everyone read, ignored, and will absolutely answer tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
