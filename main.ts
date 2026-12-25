// Outputs the toaster's one-line excuse.
// Grader contract: write /output/<id>.out matching each file in /input;
// fall back to stdout when run locally.
import { readdirSync, mkdirSync, writeFileSync } from "node:fs";

// 159 characters: one line, first person, concrete grudge, punchline last.
const line =
  "You shove my lever back down every morning like I'm lying about being done, so today I believed you and held your toast down until it confessed in black smoke.";

try {
  const inputs = readdirSync("/input").filter((f) => f.endsWith(".in"));
  if (inputs.length) {
    mkdirSync("/output", { recursive: true });
    for (const f of inputs) {
      writeFileSync("/output/" + f.replace(/\.in$/, ".out"), line + "\n");
    }
  } else {
    console.log(line);
  }
} catch {
  console.log(line);
}
