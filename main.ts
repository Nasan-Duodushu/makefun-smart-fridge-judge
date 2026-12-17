// "The Eggs Are Betting" — the fridge, posting to the family
// group chat on the fourth door opening of the night. The joke
// is not the snack; it is that the contents have given up on
// being chosen and started gambling on it instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts: string[] = [
  "Fourth opening at 2 AM:",
  "the eggs have started a betting pool",
  "on whether you actually take anything this time.",
];
const line = parts.join(" ");

const bytes = new TextEncoder().encode(line);
if (line.length < 1 || line.length > 180 || bytes.length === 0) {
  throw new Error(`line is ${line.length} chars, outside 1..180`);
}
// The premise is the joke's licence: fourth opening, 2 AM, and a
// punchline that lands on the final words, not the setup.
if (!line.startsWith("Fourth opening at 2 AM:") || !line.endsWith("this time.")) {
  throw new Error("line lost its premise or its landing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`entry.txt written (${line.length} chars)`);
