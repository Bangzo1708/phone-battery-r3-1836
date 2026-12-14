// What Your Phone Battery Really Thinks of You
//
// One line, 25 words or fewer, in the voice of a phone battery down to
// its last 3%: a deadpan witness delivering its verdict on the choices
// that led here. The specific detail doing the work is the Sunday
// screen-time report — the weekly summary every owner swipes away —
// followed by the oldest lie in streaming, "one more episode". The
// battery's closing judgment reframes its own death as the only limit
// the owner has ever actually obeyed.

import { writeFileSync } from "node:fs";

const ENTRY: string =
  "You ignored Sunday's screen-time report, begged for one more episode, " +
  "so here's 3%: the only boundary you'll respect.";

const MAX_WORDS = 25;
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
}

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = countWords(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry has ${words} words, over the ${MAX_WORDS}-word limit`);
  }
  const chars = [...text].length;
  if (chars > MAX_CHARS) {
    throw new Error(`entry has ${chars} characters, over the ${MAX_CHARS}-character gate`);
  }
}

validateEntry(ENTRY);

// The grader owns /output; write the file inside it and touch nothing else.
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });
