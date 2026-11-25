// u-alfasurya91-make-the-ai-judge-laugh-6ed40225
// One-line joke about office life.
// The program writes the joke to /output/entry.txt (1-200 chars, UTF-8).
//
// The joke, picked for the judge's brief: the setup is the reply-all storm
// every office worker has lived through — someone begging to be taken off a
// thread — and the punchline turns on the request itself backfiring: the
// asker stops being a bystander and becomes the thread's whole subject.
// It stays true to how email threads actually behave, lands in one line,
// and never explains itself.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I replied-all asking to be removed from the thread, and now I am the thread.";

// The gate allows 1-200 Unicode code points; refuse to write anything else.
if ([...JOKE].length < 1 || [...JOKE].length > 200 || !/\S/.test(JOKE)) {
  throw new Error("joke fails the entry gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
