#!/usr/bin/env node
/**
 * Build VitePress docs plus static interactive playgrounds (free-layout & fixed-layout)
 * into docs/.vitepress/dist for GitHub Pages deployment.
 */
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rawBase = process.env.DOCS_BASE ?? '/flowgram-vue/';
const docsBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const distDir = resolve(root, 'docs/.vitepress/dist');

function run(cmd, env = {}) {
  execSync(cmd, {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
}

run('pnpm --filter @flowgram-vue/docs build', { DOCS_BASE: docsBase });

const demos = [
  {
    pkg: '@flowgram-vue/demo-free-layout-simple',
    srcDist: resolve(root, 'apps/demo-free-layout-simple/dist'),
    subpath: 'play/free/',
  },
  {
    pkg: '@flowgram-vue/demo-fixed-layout-simple',
    srcDist: resolve(root, 'apps/demo-fixed-layout-simple/dist'),
    subpath: 'play/fixed/',
  },
];

for (const demo of demos) {
  const base = `${docsBase}${demo.subpath}`;
  run(`pnpm --filter ${demo.pkg} build`, { VITE_BASE: base });

  const target = resolve(distDir, demo.subpath);
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
  }
  mkdirSync(target, { recursive: true });
  cpSync(demo.srcDist, target, { recursive: true });
}

console.log(`Built docs + interactive playgrounds into ${distDir} (base: ${docsBase})`);
