#!/usr/bin/env node
/**
 * Build a publishable package to dist/ (esm + cjs + dts).
 * Vue SFC packages compile through unplugin-vue; types fall back to src shims.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

import { build } from 'tsup';
import vue from 'unplugin-vue/esbuild';

const cwd = process.cwd();
const pkgPath = resolve(cwd, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const argv = new Set(process.argv.slice(2));
const fast = argv.has('--fast');
const watch = argv.has('--watch');

function walkHasVue(dir) {
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try {
      entries = readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = join(cur, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === 'dist') {
          continue;
        }
        stack.push(full);
      } else if (entry.name.endsWith('.vue')) {
        return true;
      }
    }
  }
  return false;
}

function collectEntries() {
  const srcIndex = resolve(cwd, 'src/index.ts');
  if (!existsSync(srcIndex)) {
    return null;
  }
  /** @type {Record<string, string>} */
  const entries = { index: 'src/index.ts' };
  const exp = pkg.exports;
  if (!exp || typeof exp !== 'object' || Array.isArray(exp)) {
    return entries;
  }
  for (const [key, val] of Object.entries(exp)) {
    if (key === '.' || key === './index.css') {
      continue;
    }
    if (typeof val !== 'string') {
      continue;
    }
    if (!val.startsWith('./src/') || val.includes('*') || !val.endsWith('.ts')) {
      continue;
    }
    const name = key.replace(/^\.\//, '');
    entries[name] = val.replace(/^\.\//, '');
  }
  return entries;
}

function writeDtsShims(entries) {
  for (const [name, src] of Object.entries(entries)) {
    const distFile = resolve(cwd, 'dist', `${name}.d.ts`);
    mkdirSync(dirname(distFile), { recursive: true });
    const fromDir = dirname(distFile);
    const toSrc = relative(fromDir, resolve(cwd, src)).replace(/\\/g, '/');
    const spec = toSrc.startsWith('.') ? toSrc.replace(/\.ts$/, '') : `./${toSrc.replace(/\.ts$/, '')}`;
    writeFileSync(distFile, `export * from '${spec}';\n`);
  }
}

const entries = collectEntries();
if (!entries) {
  process.stdout.write(`skip build (no src/index.ts): ${pkg.name}\n`);
  process.exit(0);
}

const srcDir = resolve(cwd, 'src');
const hasVue = walkHasVue(srcDir);
const dts = !fast && !hasVue;

await build({
  entry: entries,
  format: ['esm', 'cjs'],
  sourcemap: true,
  clean: !watch,
  dts,
  watch,
  splitting: false,
  treeshake: true,
  minify: false,
  esbuildPlugins: hasVue ? [vue()] : [],
  external: [/^vue$/, /^@flowgram-vue\//, /^@flowgram\.ai\//],
  skipNodeModulesBundle: true,
});

if (!dts && !fast) {
  writeDtsShims(entries);
}
