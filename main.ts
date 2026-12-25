import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Ho ho ho, sorry, kiddo — one typo turned Santa into Satan, and he does not do returns.";

function writeEntry(outputDir: string): string {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  return target;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
writeEntry(outputDir);
console.log(LINE);
