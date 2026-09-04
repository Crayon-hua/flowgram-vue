#!/usr/bin/env node
/**
 * Fail if React artifacts appear under packages/, apps/, e2e/, playground/, docs/.
 * Excludes node_modules and dist (and other generated folders).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SCAN_DIRS = ['packages', 'apps', 'e2e', 'playground', 'docs'];
const SKIP_DIR_NAMES = new Set([
  'node_modules',
  'dist',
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
]);

const BANNED_FILE_EXTS = new Set(['.tsx', '.jsx']);

const CONTENT_CHECKS = [
  { id: 'react-import', re: /from\s+['"]react(?:-dom)?(?:\/[^'"]*)?['"]/ },
  { id: 'react-require', re: /require\(\s*['"]react(?:-dom)?(?:\/[^'"]*)?['"]\s*\)/ },
  { id: 'react-dom', re: /['"]react-dom(?:\/[^'"]*)?['"]/ },
  { id: 'JSX.Element', re: /JSX\.Element/ },
  { id: '@types/react', re: /@types\/react(?:-dom)?\b/ },
  { id: '@testing-library/react', re: /@testing-library\/react(?:-hooks)?\b/ },
  { id: 'registerReactComponent', re: /registerReactComponent/ },
];

const DEP_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'];

function isReactPackageName(name) {
  if (name === 'react' || name === 'react-dom') {
    return true;
  }
  if (name.startsWith('react-')) {
    return true;
  }
  if (name === '@types/react' || name.startsWith('@types/react-')) {
    return true;
  }
  if (name === '@testing-library/react' || name.startsWith('@testing-library/react-')) {
    return true;
  }
  if (
    name === 'eslint-plugin-react' ||
    name === 'eslint-plugin-react-hooks' ||
    name === '@babel/preset-react' ||
    name === '@rsbuild/plugin-react' ||
    name.startsWith('@vitejs/plugin-react') ||
    name === '@monaco-editor/react' ||
    name === '@codesandbox/sandpack-react'
  ) {
    return true;
  }
  return false;
}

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
    if (entry.isFile()) {
      files.push(full);
    }
  }
}

const hits = [];

for (const dir of SCAN_DIRS) {
  const abs = join(ROOT, dir);
  try {
    if (!statSync(abs).isDirectory()) {
      continue;
    }
  } catch {
    continue;
  }
  const files = [];
  walk(abs, files);
  for (const file of files) {
    const rel = relative(ROOT, file).replace(/\\/g, '/');
    const ext = extname(file).toLowerCase();
    if (BANNED_FILE_EXTS.has(ext)) {
      hits.push(`${rel}: .tsx/.jsx file`);
      continue;
    }
    if (!TEXT_EXTS.has(ext)) {
      continue;
    }
    let text;
    try {
      text = readFileSync(file, 'utf8');
    } catch {
      continue;
    }
    for (const check of CONTENT_CHECKS) {
      if (check.re.test(text)) {
        hits.push(`${rel}: ${check.id}`);
      }
    }
    if (ext === '.json' && file.replace(/\\/g, '/').endsWith('/package.json')) {
      try {
        const pkg = JSON.parse(text);
        for (const field of DEP_FIELDS) {
          const deps = pkg[field];
          if (!deps || typeof deps !== 'object') {
            continue;
          }
          for (const name of Object.keys(deps)) {
            if (isReactPackageName(name)) {
              hits.push(`${rel}: ${field}.${name}`);
            }
          }
        }
      } catch {
        // ignore invalid json; content checks already ran
      }
    }
  }
}

if (hits.length > 0) {
  process.stderr.write(`assert-no-react: ${hits.length} hit(s)\n`);
  for (const hit of hits) {
    process.stderr.write(`  ${hit}\n`);
  }
  process.exit(1);
}

process.stdout.write('assert-no-react: ok\n');
