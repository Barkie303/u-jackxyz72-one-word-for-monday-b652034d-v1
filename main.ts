// One Word for Monday — make.fun entry.
// The program writes exactly one word to /output/entry.txt:
// "Aurora" — first light of the week. A proper name, not a description;
// short, brisk and easy to say, and it slides into any sentence where
// Monday would go: "See you on Aurora", "Aurora morning", "Aurora afternoon".
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Aurora";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
