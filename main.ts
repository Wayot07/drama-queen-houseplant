import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one line this entry exists to deliver: a houseplant's verdict on its
// owner, eleven days after the last watering.
const LINE =
  "Eleven days without water, and you still call yourself a plant parent on your dating profile.";

// Every rule the line must satisfy before it is allowed out the door.
// Each rule is a named object: `name` identifies the rule in failure
// messages, `run` is the predicate over the candidate text. A failing rule
// aborts the run instead of writing bad output.
const checks = [
  {
    name: "length-min-1",
    run: (text) => text.length >= 1,
  },
  {
    name: "length-max-140",
    run: (text) => text.length <= 140,
  },
  {
    name: "single-line",
    run: (text) => !text.includes("\n") && !text.includes("\r"),
  },
  {
    name: "non-whitespace",
    run: (text) => text.trim().length > 0,
  },
  {
    name: "trimmed",
    run: (text) => text === text.trim(),
  },
  {
    name: "no-control-chars",
    run: (text) => ![...text].some((ch) => ch.charCodeAt(0) < 32),
  },
  {
    name: "utf8-round-trip",
    run: (text) => Buffer.from(text, "utf8").toString("utf8") === text,
  },
];

function validate(text) {
  for (const check of checks) {
    if (!check.run(text)) {
      throw new Error(`Gate check failed: ${check.name}`);
    }
  }
}

function main() {
  validate(LINE);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
}

main();
