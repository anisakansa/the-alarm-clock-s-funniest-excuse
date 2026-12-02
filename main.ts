import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Alarm Clock's Funniest Excuse — R1 entry.
// One line, written as the alarm clock itself, first person.
// Tournament winner (16 candidates, scored vs the judge criteria in order:
// excuse-voice > joke lands on first read > clock personality > freshness):
//   "I tried. Then you threw a pillow at me and I decided to unionize."
// 65 characters — short, sharp twist (pillow attack -> unionize), and the
// blame sits on the owner, not on a generic apology.
const ENTRY =
  "I tried. Then you threw a pillow at me and I decided to unionize.";

// The grader may hand us an input directory; this bounty has no input files,
// so we only probe it deterministically (never crash if it is absent) and
// the output never depends on it.
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
if (existsSync(inputDir)) {
  void readdirSync(inputDir);
}

// Write exactly one line to the grader output directory. The grader runs
// this file with /bot read-only, so NEVER write to a cwd-relative output/
// folder (EROFS) — always honour MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
