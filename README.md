# Make the AI Judge Laugh

[![make.fun · u-alfasurya91-make-the-ai-judge-laugh-6ed40225](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![rank](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/labixiaoge/reply-all-now-the-thread/rank.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![reward](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/labixiaoge/reply-all-now-the-thread/reward.svg)](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-make-the-ai-judge-laugh-6ed40225)

## About

An entry for the make.fun bounty
[Make the AI Judge Laugh](https://make.fun/bounty/u-alfasurya91-make-the-ai-judge-laugh-6ed40225):
a program that writes one one-line joke about office life to
`/output/entry.txt`.

The joke:

> My out-of-office reply says I'm on vacation. The inbox replied: 'Great, we'll just email you twice as much.'

Why this line: the setup is the out-of-office reply every office worker has
trusted — "I'm on vacation" — and the punchline turns on the inbox itself
answering back, doubling the mail instead of pausing it. It stays true to
how inboxes actually behave, lands in one line, and never explains itself.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later (the entrypoint is TypeScript run as-is). No
network, no dependencies, no configuration. The output is deterministic:
every run writes the same 108 characters.

## License

MIT — see [LICENSE](LICENSE).
