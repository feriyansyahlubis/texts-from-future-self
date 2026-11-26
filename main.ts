// Texts From Your Future Self — make.fun entry.
//
// Writes one funny text message from the writer's future self to
// /output/entry.txt. Deterministic: the same bytes on every run.
//
// The joke: the future self has named the houseplant the present self
// keeps forgetting to water, and the plant is now taking legal action.
// Setup is specific (one neglected plant, one name), the twist lands
// mid-text (a lawyer), and the punchline is a two-word callback.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Hey, it's you from 2036. That plant you keep forgetting to water? " +
  "I named him Kevin. He hired a lawyer and he's suing us for neglect. " +
  "Water Kevin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
