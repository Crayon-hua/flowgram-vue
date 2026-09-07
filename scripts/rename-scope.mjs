#!/usr/bin/env node
/**
 * @easy_vue/flowgram-<pkg> → @flowgram-vue/<pkg>
 * @easy_vue/flowgram-vue → @flowgram-vue/playground-vue
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIR_NAMES = new Set([
  'node_modules',
  'dist',
  '.git',
  '.turbo',
  'coverage',
  '.cache',
  '.lintcache',
  'doc_build',
  '.vitepress',
  'test-results',
  'playwright-report',
]);
const TEXT_EXTS = new Set([
  '.ts',
  '.js',
  '.mjs',
  '.cjs',
  '.vue',
  '.json',
  '.md',
  '.html',
  '.css',
  '.mts',
  '.cts',
  '.yml',
  '.yaml',
  '.txt',
]);

function walk(dir, files) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIR_NAMES.has(entry.name)) {
        continue;
      }
      walk(full, files);
      continue;
    }
    if (TEXT_EXTS.has(extname(entry.name)) || entry.name === '.npmrc') {
      files.push(full);
    }
  }
}

const files = [];
walk(ROOT, files);
let count = 0;
for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  if (rel === 'scripts/rename-scope.mjs') {
    continue;
  }
  const original = readFileSync(file, 'utf8');
  let next = original.split('@easy_vue/flowgram-vue').join('@flowgram-vue/playground-vue');
  next = next.split('@easy_vue/flowgram-').join('@flowgram-vue/');
  next = next.split('@easy_vue/flowgram').join('@flowgram-vue');
  if (next !== original) {
    writeFileSync(file, next);
    count += 1;
  }
}
process.stdout.write(`renamed @easy_vue/flowgram-* to @flowgram-vue/* in ${count} files\n`);
