// Where the GPS Finally Gives Up — make.fun entry.
// The program writes one line to /output/entry.txt: the GPS speaking
// out loud at the moment it gives up on the driver.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I stopped routing you four turns ago because you seemed so confident, Priya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// The grader collects outputs as another user: leave the file world-readable.
chmodSync("/output/entry.txt", 0o644);
