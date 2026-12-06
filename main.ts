// One Line, No Mercy: Roast Your Wi-Fi
// Writes one line (<=180 characters) to /output/entry.txt: a roast of my
// own Wi-Fi network and the way it keeps betraying me.
//
// The burn: the router is a coward with great PR. Full bars exactly where
// nobody works, dead air exactly where the desk is. The last clause turns
// a network complaint into a relationship joke, which is what makes the
// line worth repeating out loud.

import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");
const GATE_MAX = 180;

const ENTRY =
  "My router has full bars in the toilet and zero bars at my desk " +
  "\u2014 it's not a network, it's a long-distance relationship with a liar.";

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  // Gate: 1-180 characters, one line, not only whitespace.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > GATE_MAX) {
    fail(`entry is ${chars} characters, gate is 1-${GATE_MAX}`);
  }
  if (ENTRY.includes("\n")) fail("entry must be a single line");
  if (ENTRY.trim().length === 0) fail("entry is only whitespace");
  // The roast must aim at my own network (router, bars, desk) and land a
  // punch at the end, not trail off into a complaint.
  if (!ENTRY.includes("router") || !ENTRY.includes("liar")) {
    fail("entry lost its target or its punchline");
  }

  // Prepare /output: create it if missing, clear files inside it,
  // never delete the directory itself.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== ENTRY + "\n") fail("round-trip check failed");
  console.log(`wrote ${OUT_FILE} (${chars} chars)`);
}

main();
