// Remake entry for the Cutest Kitten Picture Showdown (Node 22, stdlib only).
// The picture lives beside this file as entry.png; the program copies those
// exact bytes to the output folder the runner names. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The gate wants one whole PNG or JPEG of at most 1 MiB and 1024 by 1024
// pixels, and the judge sees only the bytes this copy delivers.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const here = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The copy is verbatim, so every run writes byte-identical output.
mkdirSync(outDir, { recursive: true });
copyFileSync(here, join(outDir, 'entry.png'));
