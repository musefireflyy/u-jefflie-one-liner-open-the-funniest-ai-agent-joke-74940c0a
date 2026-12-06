// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
// Node 22+, stdlib only: no network, no dependencies, no shell.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My AI agent apologized three times, explained its plan for ten minutes, then confidently did the one thing I told it not to.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
