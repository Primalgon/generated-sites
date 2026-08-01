#!/usr/bin/env node
/**
 * Self-review. Run after generation, before deploy.
 *
 *   npm run selfcheck
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const FE = existsSync(join(ROOT, 'src')) ? ROOT : join(ROOT, 'frontend');

const results = [];
const add = (severity, area, name, passed, detail = '') =>
  results.push({ severity, area, name, passed, detail });

const BLOCKER = 'blocker';
const WARN = 'warn';

const read = (p) => { try { return readFileSync(p, 'utf8'); } catch { return null; } };
const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir)) {
    const full = join(dir, e);
    if (statSync(full).isDirectory()) { if (e !== 'node_modules' && e !== 'dist') walk(full, out); }
    else out.push(full);
  }
  return out;
};

/* 1. No placeholder tokens */
const indexHtml = read(join(FE, 'index.html')) ?? '';
const pageFiles = walk(join(FE, 'src/pages')).concat(walk(join(FE, 'src/sections')));
const pageSrc = pageFiles.map((f) => read(f) ?? '').join('\n');

const placeholders = /SITE_NAME|CONTACT_EMAIL|PRIMARY_CTA_LABEL|lorem ipsum|Coming soon/i;
add(BLOCKER, 'Content', 'No placeholder tokens', !placeholders.test(indexHtml + pageSrc),
  'A surviving placeholder means a brief field was never applied');

/* 2. No secrets */
const secretish = /(sk_live_|sk_test_|AKIA[0-9A-Z]{16}|-----BEGIN|eyJhbGciOi)/;
add(BLOCKER, 'Exposure', 'No secrets in frontend source', !secretish.test(pageSrc + indexHtml), '');

/* 3. No external origins */
const externalOrigin = /(fonts\.googleapis|fonts\.gstatic|cdnjs|unpkg|jsdelivr)/;
add(BLOCKER, 'CSP', 'No external origins', !externalOrigin.test(indexHtml + pageSrc),
  externalOrigin.test(indexHtml + pageSrc)
    ? 'Google Fonts / CDN reference found.'
    : 'Fonts self-hosted');

/* 4. No hardcoded prices */
const priceLiteral = /(?:price|amount|cost)\s*[:=]\s*['"]?[$£€]\d/i;
const offenders = pageFiles.filter((f) => priceLiteral.test(read(f) ?? ''));
add(BLOCKER, 'Commerce', 'No hardcoded prices', offenders.length === 0,
  offenders.length ? `${offenders.map((f) => relative(ROOT, f)).join(', ')}` : 'Prices resolve from the products table');

/* 5. Source maps */
const dist = join(FE, 'dist');
if (existsSync(dist)) {
  const distFiles = walk(dist);
  const maps = distFiles.filter((f) => f.endsWith('.map'));
  add(BLOCKER, 'Exposure', 'No source maps in dist', maps.length === 0, '');
} else {
  add(WARN, 'Exposure', 'dist/ built', false, 'Run npm run build before deploying');
}

/* Report */
const blockers = results.filter((r) => r.severity === BLOCKER && !r.passed);
const warns = results.filter((r) => r.severity === WARN && !r.passed);
const passed = results.filter((r) => r.passed);

console.log(`\n  ${blockers.length ? '✗' : '✓'}  ${passed.length} passed · ${blockers.length} blockers · ${warns.length} warnings`);
for (const b of blockers) console.log(`     ✗ [${b.area}] ${b.name}${b.detail ? `\n         ${b.detail.split('\n')[0]}` : ''}`);
console.log('');

process.exit(blockers.length ? 1 : 0);
