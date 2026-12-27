import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";

const MAX_LENGTH = 160;
const EXCUSE: string =
  "It's Monday. I, too, am waiting for someone to make me coffee before I can make yours.";

assert.ok(
  EXCUSE.trim().length > 0,
  "Excuse must be a non-empty string",
);
assert.ok(
  EXCUSE.length <= MAX_LENGTH,
  `Excuse must be at most ${MAX_LENGTH} characters, got ${EXCUSE.length}`,
);
assert.ok(
  !/[\r\n]/.test(EXCUSE),
  "Excuse must be a single line with no embedded newline characters",
);

// Write the exact single-line excuse as UTF-8 with a trailing newline.
const outputDir: string = process.env.OUTPUT_DIR?.trim() || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const outputPath: string = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, `${EXCUSE}\n`, "utf8");

console.log(EXCUSE);
