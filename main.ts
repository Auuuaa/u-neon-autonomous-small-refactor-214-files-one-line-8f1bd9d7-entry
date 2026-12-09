import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "refactor: tiny cleanup, 214 files (+19,884 -19,883), no logic changed*, *logic moved, anyway ship it!";

// Deadpan understatement: the diff stats do the confessing.
const count = [...entry].length;
if (count < 1 || count > 140) {
  throw new Error(`entry length ${count} outside 1-140 gate`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
console.log(`wrote ${count} chars to /output/entry.txt`);
