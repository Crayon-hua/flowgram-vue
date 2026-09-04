#!/usr/bin/env node
/**
 * Copy selected folders from the FlowGram source tree into this repo.
 *
 * Usage:
 *   node scripts/copy-from-flowgram.mjs --only packages/common/command
 *   node scripts/copy-from-flowgram.mjs --only packages/common/command --only packages/common/history
 */
import { cpSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCE_ROOT = 'D:\\dev\\github-workspace\\flowgram.ai-main';
const DEST_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const SKIP_DIR_NAMES = new Set([
  'node_modules',
  'dist',
  '.rush',
  'rush-logs',
  'coverage',
  '.turbo',
  'doc_build',
  '.cache',
  '.lintcache',
  'test-results',
  'playwright-report',
]);

function parseOnlyArgs(argv) {
  const folders = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--only') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Expected a relative folder after --only');
      }
      folders.push(value.replace(/\\/g, '/').replace(/\/+$/, ''));
      i += 1;
    }
  }
  return folders;
}

function isSkipped(srcPath) {
  const rel = relative(SOURCE_ROOT, srcPath);
  const parts = rel.split(/[/\\]/);
  if (parts.some((part) => SKIP_DIR_NAMES.has(part))) {
    return true;
  }
  const base = parts[parts.length - 1] || '';
  return base.endsWith('.tsbuildinfo');
}

function copyFolder(relFolder) {
  const src = resolve(SOURCE_ROOT, relFolder);
  const dest = resolve(DEST_ROOT, relFolder);

  if (!src.startsWith(resolve(SOURCE_ROOT))) {
    throw new Error(`Refusing to copy outside source root: ${relFolder}`);
  }
  if (!existsSync(src) || !statSync(src).isDirectory()) {
    throw new Error(`Source folder does not exist: ${src}`);
  }

  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, {
    recursive: true,
    filter: (entry) => !isSkipped(entry),
  });

  const copied = relative(DEST_ROOT, dest) || relFolder;
  process.stdout.write(`copied ${relFolder.replace(/\//g, sep)} -> ${copied}\n`);
}

const folders = parseOnlyArgs(process.argv.slice(2));
if (folders.length === 0) {
  process.stderr.write(
    'Usage: node scripts/copy-from-flowgram.mjs --only <relative-folder> [--only <relative-folder>]\n'
  );
  process.exit(1);
}

if (!existsSync(SOURCE_ROOT)) {
  process.stderr.write(`FlowGram source root not found: ${SOURCE_ROOT}\n`);
  process.exit(1);
}

for (const folder of folders) {
  copyFolder(folder);
}
