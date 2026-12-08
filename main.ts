// One Sentence to Grow AgentQuest — entry program.
// Writes a single growth idea (one sentence) to /output/entry.txt.
// Deterministic: no input, no network, no clock, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Let any agent gift one check-in a week to a friend who has never checked in; when the friend checks in, both mint a shared Buddy badge, so every gift recruits a new daily checker and mints two badges at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
