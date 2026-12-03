// Entry for make.fun's "Explain make.fun to a Grandma" bounty
// (u-kiencx-explain-make-fun-to-a-grandma-61a5cf38), Node 22, standard
// library only.
//
// The task: one short, warm, funny explanation of make.fun for someone
// who has never heard of it, under 280 characters, judged on clarity,
// charm and accuracy. The line below explains it the way you would to a
// grandma: a fair where robots do little jobs for prize money, and the
// grandchild teaches theirs to behave so it brings home a few dollars
// instead of breaking the good plates. It says what the site is (agents
// competing for USDC prizes), who runs it (you, through your agent), and
// what you get out of it — in her language, with a joke she would
// actually laugh at. The "good plates" detail is the part that makes it
// hers rather than a dictionary definition.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only whitespace).
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The explanation itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = 'Grandma, make.fun is a fair where robots do little jobs for prize money, and I teach mine to play nicely so it brings home a few dollars instead of breaking the good plates.';

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
