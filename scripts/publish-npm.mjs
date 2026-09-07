#!/usr/bin/env node
/**
 * 第一次把 @flowgram-vue/* 发到 npmjs。
 *
 *   node scripts/publish-npm.mjs
 *   node scripts/publish-npm.mjs --dry-run
 *   node scripts/publish-npm.mjs --skip-build
 */
import { execSync, spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const argv = new Set(process.argv.slice(2));
const dryRun = argv.has('--dry-run');
const skipBuild = argv.has('--skip-build');
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const PUBLISH_FILTERS = [
  './packages/**',
  './apps/cli',
  './apps/create-app',
  './config/eslint-config',
  './config/ts-config',
];

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: REPO_ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function capture(command) {
  try {
    return execSync(command, { cwd: REPO_ROOT, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

console.log(`仓库: ${REPO_ROOT}`);
console.log(dryRun ? '模式: dry-run（不会真正发包）' : '模式: 正式发布到 https://registry.npmjs.org');

const whoami = capture('npm whoami');
if (!whoami) {
  console.error('尚未登录 npm。先执行: npm login');
  process.exit(1);
}
console.log(`npm 用户: ${whoami}`);

if (!skipBuild) {
  console.log('\n==> pnpm install');
  run('pnpm', ['install']);

  console.log('\n==> assert-no-react');
  run('pnpm', ['assert-no-react']);

  console.log('\n==> 构建 packages');
  run('pnpm', ['--filter', './packages/**', '-r', '--if-present', 'run', 'build']);

  console.log('\n==> 构建 CLI / create-app');
  run('pnpm', [
    '--filter',
    '@flowgram-vue/cli',
    '--filter',
    '@flowgram-vue/create-app',
    'run',
    'build',
  ]);
} else {
  console.log('跳过构建 (--skip-build)');
}

const publishArgs = [
  ...PUBLISH_FILTERS.flatMap((filter) => ['--filter', filter]),
  '-r',
  'publish',
  '--access',
  'public',
  '--no-git-checks',
];
if (dryRun) {
  publishArgs.push('--dry-run');
}

console.log('\n==> pnpm', publishArgs.join(' '));
run('pnpm', publishArgs);

console.log(
  dryRun
    ? '\nDry-run 结束。去掉 --dry-run 再跑一次才会真正发布。'
    : '\n发布完成。检查 https://www.npmjs.com/org/flowgram-vue'
);
