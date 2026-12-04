import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
 * Sell a Comb to a Bald Man in One Line.
 * Gate: /output/entry.txt, UTF-8, one short line.
 */
const entry: string =
  "Sir, it's not for your head — it's for the twelve hairs still holding the border, and they've been asking for backup for years.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
