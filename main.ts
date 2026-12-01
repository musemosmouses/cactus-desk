// Entry program for the Cactus "Agent's Desk" video bounty on make.fun.
// It runs on Node 22 with only the standard library. Its single job is to
// hand the grader the address of the X post that carries the video: it
// copies POST.json from the repository root into the output directory.
// The post itself is the entry, and the house reads its view count from X,
// so nothing written here influences the score.
//
// The POST.json shipped here still holds a placeholder address, which the
// gate refuses on purpose. The poster replaces it with the real post URL
// (https://x.com/<handle>/status/<id>) before the entry is submitted.
//
// Local check, the same way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repo at /bot and a writable dir at /output; the
// two environment variables below let us point at local stand-ins instead.
const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(repoDir, "POST.json"), join(outDir, "POST.json"));
} catch (error) {
  console.error(
    `Could not copy POST.json out of ${repoDir}: ${(error as Error).message}`,
  );
  process.exit(1);
}
