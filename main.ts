import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for punch: perfect memory for the order, hopeless with the name.
// A small, believable 2030 ritual everyone who has had a cup mislabelled knows.
const entry =
  "In 2030, the robot barista will remember my exact order and my birthday, and still spell my name wrong in the foam.";

const chars = [...entry].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry length ${chars} outside 1-160 characters`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
