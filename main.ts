// Self-Incriminating Bug Lines entry.
// Writes one funny bug-report subject line to entry.txt in the output dir.
import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Revised draft: raised the stakes (lost thesis) and kept the
// "sure I was sure" loop as the punchline; still one breath.
const line =
  "BUG: I clicked 'Delete everything,' typed DELETE, hit Yes twice, lost my thesis — the app never asked if I was sure I was sure";

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of at most 200 chars, got ${line.length}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(line);
