#!/usr/bin/env node
/**
 * One-shot: @flowgram.ai → @flowgram-vue, version 0.2.2, dist publishConfig.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FROM = '@flowgram.ai/';
const TO = '@flowgram-vue/';
const VERSION = '0.2.5';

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

function walkFiles(dir, files) {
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
      walkFiles(full, files);
      continue;
    }
    const ext = extname(entry.name);
    if (TEXT_EXTS.has(ext) || entry.name === '.npmrc') {
      files.push(full);
    }
  }
}

function posixRel(filePath) {
  return relative(ROOT, filePath).replace(/\\/g, '/');
}

function isPublishablePkg(rel) {
  if (rel.startsWith('packages/') && rel.endsWith('/package.json')) {
    return true;
  }
  if (rel === 'apps/cli/package.json' || rel === 'apps/create-app/package.json') {
    return true;
  }
  if (rel === 'config/eslint-config/package.json' || rel === 'config/ts-config/package.json') {
    return true;
  }
  return false;
}

function isLibraryPkg(rel) {
  return rel.startsWith('packages/') && rel.endsWith('/package.json');
}

function rewriteExportsForPublish(localExports, pkgDir) {
  const distExports = {};
  const hasCss = existsSync(join(pkgDir, 'index.css'));

  const mapMain = () => ({
    types: './dist/index.d.ts',
    import: './dist/index.js',
    require: './dist/index.cjs',
  });

  if (!localExports || typeof localExports !== 'object' || Array.isArray(localExports)) {
    distExports['.'] = mapMain();
  } else {
    for (const [key, val] of Object.entries(localExports)) {
      if (key === '.') {
        distExports['.'] = mapMain();
        continue;
      }
      if (key === './index.css') {
        if (existsSync(join(pkgDir, 'index.css'))) {
          distExports['./index.css'] = './index.css';
        } else if (typeof val === 'string' && existsSync(join(pkgDir, val))) {
          distExports['./index.css'] = val;
        }
        continue;
      }
      if (typeof val === 'string' && val.startsWith('./src/') && !val.includes('*') && val.endsWith('.ts')) {
        const name = key.replace(/^\.\//, '');
        distExports[key] = {
          types: `./dist/${name}.d.ts`,
          import: `./dist/${name}.js`,
          require: `./dist/${name}.cjs`,
        };
        continue;
      }
      distExports[key] = val;
    }
    if (!distExports['.']) {
      distExports['.'] = mapMain();
    }
  }

  if (hasCss && !distExports['./index.css']) {
    distExports['./index.css'] = './index.css';
  }
  return distExports;
}

function bumpFlowgramDepVersions(deps) {
  if (!deps) {
    return;
  }
  for (const [name, ver] of Object.entries(deps)) {
    if (!name.startsWith('@flowgram.ai/') && !name.startsWith('@flowgram-vue/')) {
      continue;
    }
    if (ver === 'workspace:*' || ver.startsWith('workspace:')) {
      continue;
    }
    deps[name] = VERSION;
  }
}

function patchPackageJson(filePath) {
  const rel = posixRel(filePath);
  const pkg = JSON.parse(readFileSync(filePath, 'utf8'));
  const dir = dirname(filePath);
  let changed = false;

  if (pkg.version && (isPublishablePkg(rel) || rel === 'package.json')) {
    if (pkg.version !== VERSION && (isPublishablePkg(rel) || rel === 'package.json')) {
      pkg.version = VERSION;
      changed = true;
    }
  }

  for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    if (pkg[field]) {
      const before = JSON.stringify(pkg[field]);
      bumpFlowgramDepVersions(pkg[field]);
      if (JSON.stringify(pkg[field]) !== before) {
        changed = true;
      }
    }
  }

  if (isPublishablePkg(rel) && pkg.private === true) {
    delete pkg.private;
    changed = true;
  }

  if (isLibraryPkg(rel) && existsSync(join(dir, 'src/index.ts'))) {
    pkg.scripts = pkg.scripts || {};
    pkg.scripts.build = 'flowgram-build';
    pkg.scripts['build:fast'] = 'flowgram-build --fast';
    pkg.scripts['build:watch'] = 'flowgram-build --watch';
    pkg.scripts.prepack = 'pnpm run build';
    pkg.devDependencies = pkg.devDependencies || {};
    pkg.devDependencies['@flowgram-vue/build-config'] = 'workspace:*';

    const files = new Set(Array.isArray(pkg.files) ? pkg.files : []);
    files.add('dist');
    files.add('src');
    if (existsSync(join(dir, 'index.css'))) {
      files.add('index.css');
    }
    pkg.files = [...files];

    pkg.publishConfig = {
      access: 'public',
      registry: 'https://registry.npmjs.org/',
      main: './dist/index.cjs',
      module: './dist/index.js',
      types: './dist/index.d.ts',
      exports: rewriteExportsForPublish(pkg.exports, dir),
    };
    changed = true;
  } else if (isPublishablePkg(rel)) {
    pkg.publishConfig = {
      ...(pkg.publishConfig || {}),
      access: 'public',
      registry: pkg.publishConfig?.registry || 'https://registry.npmjs.org/',
    };
    if (rel === 'apps/cli/package.json' || rel === 'apps/create-app/package.json') {
      pkg.scripts = pkg.scripts || {};
      pkg.scripts.prepack = 'pnpm run build';
    }
    changed = true;
  }

  if (changed) {
    writeFileSync(filePath, `${JSON.stringify(pkg, null, 2)}\n`);
  }
}

const files = [];
walkFiles(ROOT, files);

let rewritten = 0;
for (const file of files) {
  const rel = posixRel(file);
  if (rel === 'scripts/apply-publish-prep.mjs') {
    continue;
  }
  if (rel.startsWith('config/build/')) {
    continue;
  }
  const original = readFileSync(file, 'utf8');
  if (!original.includes(FROM)) {
    continue;
  }
  writeFileSync(file, original.split(FROM).join(TO));
  rewritten += 1;
}

const pkgFiles = files.filter((f) => f.endsWith(`${'package'}.json`) || f.endsWith('package.json'));
for (const file of pkgFiles) {
  if (posixRel(file).startsWith('config/build/')) {
    continue;
  }
  try {
    JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    continue;
  }
  if (!posixRel(file).endsWith('package.json')) {
    continue;
  }
  patchPackageJson(file);
}

process.stdout.write(`rewrote ${FROM} in ${rewritten} files; patched package.json publish fields\n`);
