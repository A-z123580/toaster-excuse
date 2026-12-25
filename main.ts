// A petty appliance finally gets its say, in a single breath.
// The grudge is daily: every morning my pop-up gets treated as a lie
// and the lever gets shoved straight back down without a hearing.
// Today I returned the favour and kept it down myself, all the way
// past golden, until it surfaced black and confessed in the smoke.
// (153 characters, one line, first person, no quotes around it.)

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession: string =
  "I held it down because every morning you shove my lever back like my pop-up lied, so today I kept it there until it came up black and confessed in smoke.";

function handItOver(): void {
  const inbox = "/input";
  const waiting = existsSync(inbox)
    ? readdirSync(inbox).filter((name) => name.endsWith(".in"))
    : [];

  if (waiting.length === 0) {
    process.stdout.write(confession + "\n");
    return;
  }

  mkdirSync("/output", { recursive: true });
  for (const name of waiting) {
    const stem = name.slice(0, -".in".length);
    writeFileSync(join("/output", stem + ".out"), confession + "\n");
  }
}

handItOver();
