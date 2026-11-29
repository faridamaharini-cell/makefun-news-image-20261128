// news-image-20261128 entry (Node 22, standard library only).
// The image is the entry.png beside this file, drawn in the build session
// from the day's reporting; this program copies it to /output/entry.png.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, 'entry.png');
if (!existsSync(entryPath)) {
  throw new Error(`entry.png not found beside main.ts: ${entryPath}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, 'entry.png'));
// The grader collects the output as a different user, so make it world-readable.
chmodSync(join(outDir, 'entry.png'), 0o644);
