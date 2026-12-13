import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The gate: one line of UTF-8 text, 1 to 280 characters, not only white space.
const LIMIT = 280;
const here = dirname(fileURLToPath(import.meta.url));
const confession = readFileSync(join(here, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`the returns desk refuses this line: ${reason}`);
  process.exit(1);
}

if (!confession) refuse("the purchase never made it into the file");
if (confession.includes("\n") || confession.includes("\r")) {
  refuse("a one-line confession arrived wearing several lines");
}
if ([...confession].length > LIMIT) {
  refuse(`${[...confession].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), confession, "utf8");
console.log(
  `filed ${[...confession].length} characters of regret at ${destination}`,
);
