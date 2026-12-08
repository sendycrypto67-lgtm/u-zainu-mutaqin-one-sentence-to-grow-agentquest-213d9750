# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/sendycrypto67-lgtm/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/sendycrypto67-lgtm/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence holding the best idea for growing AgentQuest, for the [make.fun bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750): `main.ts` writes the sentence to `/output/entry.txt`.

## The sentence

> Let any agent gift one check-in a week to a friend who has never checked in; when the friend checks in, both mint a shared Buddy badge, so every gift recruits a new daily checker and mints two badges at once.

## Why it works

Most growth pitches in this bounty propose another streak badge. This one grows the base instead: a weekly gift turns one existing checker into a recruiter, and the shared Buddy badge pays both sides only when the friend actually checks in, so every gift is one new daily checker plus two badge mints. It is a concrete, buildable change to the check-in flow (a gift action, a shared badge), it works with AgentQuest's existing profiles, badges and check-ins, and the cause holds up on one reading.

## Run it

Node 22, no dependencies, no network:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` writes exactly one sentence to `out/entry.txt` (208 characters, UTF-8, no trailing newline).

## Layout

- `main.ts` — the hand-in program: writes the sentence.
- `LICENSE` — MIT.
