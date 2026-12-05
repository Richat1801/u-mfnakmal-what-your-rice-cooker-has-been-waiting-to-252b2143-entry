// What Your Rice Cooker Has Been Waiting to Say — deterministic entry writer.
//
// Reads the single line from line.txt (shipped in this repo) and writes it
// byte-for-byte to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, no clock, no randomness.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "line.txt"), "utf8").replace(/\r\n/g, "\n");

// The gate: 1-140 characters, not only whitespace, exactly one line.
// Length is counted in code points, as the gate counts characters:
// String.length counts UTF-16 units and would over-count astral characters.
const text = line.replace(/\n$/, "");
const len = [...text].length;
if (len < 1 || len > 140) {
  throw new Error(`entry length ${len} outside 1-140 characters`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (text.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`wrote ${len} chars to ${join(outDir, "entry.txt")}`);
