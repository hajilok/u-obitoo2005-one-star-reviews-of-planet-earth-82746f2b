// One-Star Reviews of Planet Earth — entrypoint.
// Writes the single 1-star review line to /output/entry.txt (1-159 chars, UTF-8).
// Deterministic: the same line on every run, no randomness, no network, no env.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "★☆☆☆☆ The free trial (childhood) was lovely. Then they patched in gravity, mosquitoes, February and a subscription to Mondays.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.MAKEFUN_BOT_DIR ? join(process.env.MAKEFUN_BOT_DIR, "out") : "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
