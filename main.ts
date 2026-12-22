// The Mosquito That Found You at 3 A.M.: One Line
// A single funny line spoken by the mosquito, naming the time,
// the place in the room, and the bite spot, in at most 100 characters.
//
// The joke is written as a tiny restaurant review left by the biter:
// the hour sets the scene, the ankle just outside the blanket is the
// one patch of skin a sleeper always leaves exposed, and the verdict
// "five stars, would bite again" lands the punchline in the mosquito's
// own satisfied voice. No explanation, no second line.
//
// Running this program writes the line to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output) and also
// prints it to stdout so a local run shows exactly what was entered.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 80 characters: inside the 100-character gate, with room to spare.
const entry =
  "3 a.m., your left ankle, just outside the blanket: five stars, would bite again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
