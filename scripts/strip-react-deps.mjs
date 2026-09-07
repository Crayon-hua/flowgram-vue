#!/usr/bin/env node
/**
 * Remove React-related keys from package.json dependency fields.
 *
 * Usage:
 *   node scripts/strip-react-deps.mjs
 *   node scripts/strip-react-deps.mjs --only packages/common/utils
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEP_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies'];

function parseOnlyArgs(argv) {
  const folders = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--only') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Expected a relative folder after --only');
      }
      folders.push(resolve(ROOT, value));
      i += 1;
    }
  }
  return folders;
}

function isReactPackageName(name) {
  if (name === '@flowgram-vue/reactive') {
    return false;
  }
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
    name === 'eslint-plugin-jsx-a11y' ||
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

function walkPackageJson(dir, files) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === 'node_modules' ||
        entry.name === 'dist' ||
        entry.name === '.git' ||
        entry.name === '.turbo'
      ) {
        continue;
      }
      walkPackageJson(full, files);
      continue;
    }
    if (entry.isFile() && entry.name === 'package.json') {
      files.push(full);
    }
  }
}

function stripFile(file) {
  const raw = readFileSync(file, 'utf8');
  let pkg;
  try {
    pkg = JSON.parse(raw);
  } catch {
    return [];
  }
  const removed = [];
  for (const field of DEP_FIELDS) {
    const deps = pkg[field];
    if (!deps || typeof deps !== 'object') {
      continue;
    }
    for (const name of Object.keys(deps)) {
      if (isReactPackageName(name)) {
        delete deps[name];
        removed.push(`${field}.${name}`);
      }
    }
    if (Object.keys(deps).length === 0) {
      delete pkg[field];
    }
  }
  if (removed.length > 0) {
    writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
  }
  return removed;
}

const only = parseOnlyArgs(process.argv.slice(2));
const files = [];
if (only.length > 0) {
  for (const dir of only) {
    walkPackageJson(dir, files);
  }
} else {
  walkPackageJson(ROOT, files);
}

let total = 0;
for (const file of files) {
  const removed = stripFile(file);
  if (removed.length === 0) {
    continue;
  }
  total += removed.length;
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  process.stdout.write(`${rel}: stripped ${removed.join(', ')}\n`);
}

process.stdout.write(
  `strip-react-deps: removed ${total} key(s) from ${files.length} package.json file(s)\n`
);
