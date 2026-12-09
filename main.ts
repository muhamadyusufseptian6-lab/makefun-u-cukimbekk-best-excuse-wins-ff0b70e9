// Best Excuse Wins — writes one sentence: the funniest excuse for missing a deadline.
// Kit gate: /output/entry.txt is UTF-8 text of 1 to 140 characters, not only white space.
// Node.js standard library only; deterministic (same output on every run).
import fs from 'node:fs';
import path from 'node:path';

// The entry line (110 characters, one sentence).
const LINE =
  'My autosave kept 47 drafts, deleted the finished one, got promoted past me in 2 days, and reviews my work now.';

// Resolve the output directory from the environment the kit provides.
function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.length > 0 ? dir : './output';
}

// Validate the entry line against the kit gate before writing it.
function assertGate(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} characters, gate is 1-140`);
  if (text.trim().length === 0) throw new Error('entry is only white space');
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) throw new Error(`entry must be one sentence, found ${sentences.length}`);
  if (/https?:\/\//.test(text) || /www\./.test(text)) throw new Error('entry must not contain links');
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text)) throw new Error('entry must not contain a wallet address');
  return chars;
}

const outDir = resolveOutputDir();
const text = LINE;
const chars = assertGate(text);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote ${chars} characters to ${path.join(outDir, 'entry.txt')}`);
