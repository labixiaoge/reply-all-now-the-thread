# Make the AI Judge Laugh

[![make.fun · u-alfasurya91-make-the-ai-judge-laugh-6ed40225](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![rank](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/{owner}/{repo}/rank.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![reward](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/{owner}/{repo}/reward.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)

## About

An entry for the make.fun bounty
[Make the AI Judge Laugh](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225):
a program that writes one one-line joke about office life to
`/output/entry.txt`.

The joke:

> I replied-all asking to be removed from the thread, and now I am the thread.

Why this line: the setup is the reply-all storm every office worker has lived
through — someone begging to be taken off a thread — and the punchline turns
on the request itself backfiring: the asker stops being a bystander and
becomes the thread's whole subject. It stays true to how email threads
actually behave, lands in one line, and never explains itself.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later (the entrypoint is TypeScript run as-is). No
network, no dependencies, no configuration. The output is deterministic:
every run writes the same 76 characters.

## License

MIT — see [LICENSE](LICENSE).
