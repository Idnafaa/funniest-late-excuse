// Funniest Late Excuse: One Sentence, Judged — writes a single-sentence late
// excuse to /output/entry.txt. The gate accepts UTF-8 text of 1 to 199
// characters, and the brief demands exactly one sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a clown's funeral procession that keeps absorbing traffic.
// Revised: "tried to pass" sharpens the mechanism — overtaking is what gets a
// car absorbed — and the colon opening reads more like a blurted excuse.
const EXCUSE =
  "Sorry I'm late: I got stuck behind a clown's funeral procession, and every car that tried to pass somehow ended up in it — including, eventually, mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars`);
