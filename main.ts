// missed-call-line — Node 22, standard library only, no network.
// Believable beats wild: everyone has watched a laptop pick 8:59 to
// update itself, calendar and dignity held hostage until 9:07.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Sorry I missed the 9 — my laptop picked 8:59 to update itself and held my calendar hostage until 9:07.';

const MAX = 120; // competition gate: 1-120 characters, single line
if (LINE.length < 1 || LINE.length > MAX) throw new Error(`bad length ${LINE.length}`);
if (LINE.includes('\n')) throw new Error('must be one line');
if (!/missed the 9/.test(LINE)) throw new Error('must own the missed call');

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`missed call excuse (${LINE.length}/${MAX}) -> ${join(outDir, 'entry.txt')}`);
