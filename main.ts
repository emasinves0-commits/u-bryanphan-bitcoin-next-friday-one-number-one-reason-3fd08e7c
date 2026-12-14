// Entry point for the make.fun "Bitcoin Next Friday: One Number, One
// Reason" bounty
// (u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).
// Node 22 / Bun, standard library only: writes the one-line price call
// to entry.txt in the output directory, where the sealed gate scorer
// checks it (UTF-8, 1-160 characters) before the judge reads it.
// Revision: live make.fun badges in README; entry line unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC $50,240 Friday: ETFs just took in $571M after six outflow weeks, and $65.6M of wiped shorts leaves the $50,000 call wall undefended.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error("entry must be 1-160 characters, got " + entry.length);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("entry.txt written to " + outDir + " (" + entry.length + " characters)");
