import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "The typo was in a variable called tabsOpen, so I opened 47 tabs to check whether fixing it changes the count.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`ENTRY must be 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.includes("\u2028") || ENTRY.includes("\u2029")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("verification failed: /output/entry.txt does not match ENTRY");
}

console.log(`entry written: ${ENTRY.length} characters`);
