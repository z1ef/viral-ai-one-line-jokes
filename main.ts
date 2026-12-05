// Viral AI One-Line Jokes — make.fun entry.
//
// An AI assistant that finishes your sentences — including the apology
// to your wife that you had not worked out yet. The joke is the
// assistant being better at the marriage than the human: it knows what
// he did wrong before he does, and says sorry first, on his behalf.
// Concrete scene (yesterday, the apology), one specific person (his
// wife), and the twist is the reversal — the helper out-apologizes
// the human.
//
// The program prints exactly one line to stdout and also writes it to
// /output/entry.txt (or the directory $MAKEFUN_OUTPUT_DIR names), the
// way the grader reads program/v1 entries. No other output.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (161 characters, limit 280). One sentence, one scene: the
// assistant finishing sentences is a convenience until it finishes the
// one sentence you most needed to say yourself — and gets there first.
const JOKE =
  "My AI assistant finishes my sentences now, which is great — except yesterday it finished my apology to my wife before I'd figured out what I was apologizing for.";

const MAX_CHARS = 280;

function checkLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0) {
    throw new Error("joke line is empty");
  }
  if (chars.length > MAX_CHARS) {
    throw new Error(
      `joke line is ${chars.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("joke line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke line must be a single line");
  }
}

checkLine(JOKE);

// An empty or whitespace-only $MAKEFUN_OUTPUT_DIR is treated as unset:
// passing "" to mkdirSync throws, and an empty variable is a mis-set
// environment, not a request to write nowhere.
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = rawOutputDir ? rawOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
// No trailing newline: the file must be exactly the one line, so what
// the grader reads is what checkLine approved, byte for byte.
writeFileSync(outputPath, JOKE, "utf8");
chmodSync(outputPath, 0o644);

// Prove the round trip: read the file back and refuse to finish if it
// is not exactly the line. A silent short write would hand the judge
// a truncated joke, so fail loudly here instead. Check bytes as well as
// characters: a UTF-8 surprise or a stray newline changes the byte
// count first, and the gate scores bytes.
const written = readFileSync(outputPath);
if (
  written.length !== new TextEncoder().encode(JOKE).length ||
  written.toString("utf8") !== JOKE
) {
  throw new Error("entry.txt does not match the joke line");
}

// Exactly the one line on stdout, nothing else.
console.log(JOKE);
