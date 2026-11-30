#!/usr/bin/env node
/**
 * Copies the plan Markdown files into ./content/plan so the app's content can be rebuilt.
 *
 *   node scripts/sync-plan.mjs                    # from ../DSA-Mastery-Plan
 *   node scripts/sync-plan.mjs <path-to-plan>     # from another folder
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = process.argv[2] ? resolve(process.argv[2]) : resolve(root, '..', 'DSA-Mastery-Plan');
const target = join(root, 'content', 'plan');

if (!existsSync(source)) {
  console.error(`✖ Plan folder not found: ${source}\n  Pass the path: node scripts/sync-plan.mjs /path/to/DSA-Mastery-Plan`);
  process.exit(1);
}

mkdirSync(target, { recursive: true });
const files = readdirSync(source).filter((f) => /^\d{2}-.*\.md$/.test(f));
for (const f of files) copyFileSync(join(source, f), join(target, f));
console.log(`✔ Copied ${files.length} plan files from ${source}`);
