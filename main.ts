import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this joke: the 2026-11-24 field study of 253 office-joke entries
// found the board saturated with printer, meeting, reply-all, email, HR,
// plant, calendar, standup and out-of-office angles, and our own prior
// entry already used "take this offline". The badge photo is a fresh,
// specific, overheard-in-the-break-room detail: every coworker has one,
// taken on day one. The setup builds naive day-one optimism ("free coffee
// was a perk") and the payoff reframes it in the last word ("a warning"),
// so the twist is earned by the setup and lands at the end of the line,
// in a voice that sounds like something a real coworker would say aloud.
// One-line office joke entry for make.fun.
// The gate requires /output/entry.txt to be UTF-8 text of 1-280 characters,
// a single line, and not only white space. This entry is 111 characters.
const MAX_CHARS = 280;

const JOKE =
  "My badge photo was taken on day one, back when I still thought the free coffee was a perk instead of a warning.";

if ([...JOKE].length < 1 || [...JOKE].length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} characters, got ${[...JOKE].length}`,
  );
}
if (JOKE.includes("\n") || JOKE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
