// u-alfasurya91-make-the-ai-judge-laugh-6ed40225
// One-line joke about office life.
// The program writes the joke to /output/entry.txt (1-200 chars, UTF-8).
//
// The joke, picked for the judge's brief: the setup is the out-of-office
// reply every office worker has trusted — "I'm on vacation" — and the
// punchline turns on the inbox itself answering back, doubling the mail
// instead of pausing it. It stays true to how inboxes actually behave,
// lands in one line, and never explains itself.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My out-of-office reply says I'm on vacation. The inbox replied: 'Great, we'll just email you twice as much.'";

// The gate allows 1-200 Unicode code points; refuse to write anything else.
if ([...JOKE].length < 1 || [...JOKE].length > 200 || !/\S/.test(JOKE)) {
  throw new Error("joke fails the entry gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
