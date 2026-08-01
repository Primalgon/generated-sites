#!/usr/bin/env node
/**
 * Performance and hygiene gate for a generated site.
 *
 *   npm run build && npm run budget
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { existsSync } from 'node:fs';

const DIST = 'dist';
const ASSETS = join(DIST, 'assets');

const BUDGET = {
  entryJs: 190 * 1024,
  anyOtherChunk: 120 * 1024,
  totalCss: 40 * 1024,
  initialTotal: 240 * 1024,
};

const kb = (n) => `${(n / 1024).toFixed(1)} kB`;

if (!existsSync(DIST)) {
  console.error('No dist/ directory. Run `npm run build` first.');
  process.exit(1);
}

const failures = [];
const warnings = [];
const notes = [];

const files = await readdir(ASSETS);
const chunks = [];

for (const name of files) {
  const path = join(ASSETS, name);
  const raw = await readFile(path);
  chunks.push({
    name,
    path,
    ext: extname(name),
    bytes: (await stat(path)).size,
    gzip: gzipSync(raw).length,
    text: ['.js', '.css', '.html'].includes(extname(name)) ? raw.toString('utf8') : '',
  });
}

const js = chunks.filter((c) => c.ext === '.js');
const css = chunks.filter((c) => c.ext === '.css');

const html = await readFile(join(DIST, 'index.html'), 'utf8');
const entryMatch = html.match(/<script[^>]+src="\/assets\/([^"]+\.js)"/);
const entry = js.find((c) => c.name === entryMatch?.[1]) ?? js.find((c) => c.name.startsWith('index'));

if (!entry) {
  failures.push('Could not identify the entry chunk from index.html.');
}

if (entry && entry.gzip > BUDGET.entryJs) {
  failures.push(`Entry chunk ${entry.name} is ${kb(entry.gzip)} gzipped, over the ${kb(BUDGET.entryJs)} budget.`);
}

const totalCss = css.reduce((n, c) => n + c.gzip, 0);
if (totalCss > BUDGET.totalCss) {
  warnings.push(`CSS totals ${kb(totalCss)} gzipped, over ${kb(BUDGET.totalCss)}.`);
}

for (const c of js) {
  if (c === entry) continue;
  if (c.gzip > BUDGET.anyOtherChunk) {
    warnings.push(`Chunk ${c.name} is ${kb(c.gzip)} gzipped, over the ${kb(BUDGET.anyOtherChunk)} per-chunk budget.`);
  }
}

const initial = (entry?.gzip ?? 0) + totalCss;
if (initial > BUDGET.initialTotal) {
  failures.push(`Initial payload is ${kb(initial)} gzipped, over the ${kb(BUDGET.initialTotal)} budget.`);
}

/* Leaks and leftovers */

const SECRET_PATTERNS = [
  [/sk_live_[A-Za-z0-9]{10,}/, 'a live Stripe secret key'],
  [/sk_test_[A-Za-z0-9]{10,}/, 'a test Stripe secret key'],
  [/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\./, 'what looks like a JWT'],
];

const LOREM = /\b(lorem ipsum|dolor sit amet|your company here)\b/i;

const textFiles = [...chunks.filter((c) => c.text), { name: 'index.html', text: html }];

for (const f of textFiles) {
  for (const [re, label] of SECRET_PATTERNS) {
    if (re.test(f.text)) {
      failures.push(`${f.name} contains ${label}.`);
    }
  }
  if (LOREM.test(f.text)) {
    failures.push(`${f.name} contains placeholder copy.`);
  }
}

const maps = files.filter((f) => f.endsWith('.map'));
if (maps.length) {
  failures.push(`Source maps in the build output (${maps.join(', ')}).`);
}

/* Report */

console.log('\nBundle');
console.log('------');
if (entry) console.log(`  entry         ${entry.name.padEnd(34)} ${kb(entry.gzip).padStart(9)} gz  (${kb(entry.bytes)} raw)`);
for (const c of js.filter((c) => c !== entry).sort((a, b) => b.gzip - a.gzip)) {
  console.log(`  chunk         ${c.name.padEnd(34)} ${kb(c.gzip).padStart(9)} gz`);
}
for (const c of css) console.log(`  css           ${c.name.padEnd(34)} ${kb(c.gzip).padStart(9)} gz`);
console.log(`  initial load  ${''.padEnd(34)} ${kb(initial).padStart(9)} gz  (budget ${kb(BUDGET.initialTotal)})`);

if (notes.length) {
  console.log('\nNotes');
  for (const n of notes) console.log(`  · ${n}`);
}
if (warnings.length) {
  console.log('\nWarnings');
  for (const w of warnings) console.log(`  ! ${w}`);
}
if (failures.length) {
  console.log('\nFailures');
  for (const f of failures) console.log(`  ✗ ${f}`);
}

const result = {
  passed: failures.length === 0,
  initial_gzip: initial,
  entry_gzip: entry?.gzip ?? null,
  chunks: js.length + css.length,
  failures,
  warnings,
};

console.log(`\n${result.passed ? 'PASS' : 'FAIL'} — ${failures.length} failure(s), ${warnings.length} warning(s)\n`);
console.log('::result::' + JSON.stringify(result));

process.exit(result.passed ? 0 : 1);
