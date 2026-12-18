import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for punchline timing: premise up front, the cheese turn lands last.
const entry =
  "Family update — 2 AM, fourth opening: he still hasn't taken anything, he's just checking if the leftover cheese has changed its mind.";

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`${[...entry].length} characters`);
