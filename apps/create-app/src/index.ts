/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { existsSync, readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import chalk from 'chalk';
import { Command } from 'commander';
import fs from 'fs-extra';
import inquirer from 'inquirer';

const TEMPLATE_IDS = ['free-layout', 'fixed-layout', 'vite', 'playground'] as const;

type TemplateId = (typeof TEMPLATE_IDS)[number];

const TEMPLATE_CHOICES = [
  { name: 'Free Layout (Vue 3 + Vite)', value: 'free-layout' },
  { name: 'Fixed Layout (Vue 3 + Vite)', value: 'fixed-layout' },
  { name: 'Vite Demo Simple', value: 'vite' },
  { name: 'Playground (infinite canvas)', value: 'playground' },
];

const ALIASES: Record<string, TemplateId> = {
  'free-layout': 'free-layout',
  'fixed-layout': 'fixed-layout',
  vite: 'vite',
  playground: 'playground',
  'demo-free-layout': 'free-layout',
  'demo-fixed-layout': 'fixed-layout',
  'demo-vite': 'vite',
  'demo-playground': 'playground',
};

function templatesRoot(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  return path.resolve(here, '../templates');
}

const SCOPE_PREFIX = '@flowgram-vue/';

function updateFlowGramVersions(
  dependencies: Record<string, string> | undefined,
  latestVersion: string
) {
  if (!dependencies) {
    return;
  }
  for (const packageName of Object.keys(dependencies)) {
    if (packageName.startsWith(SCOPE_PREFIX)) {
      dependencies[packageName] = latestVersion;
    }
  }
}

/** Same release as this CLI. Do not query the official React `@flowgram-vue/*` registry. */
function resolveFlowgramVersion(): string {
  let dir = path.dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 8; i++) {
    const candidate = path.join(dir, 'package.json');
    if (existsSync(candidate)) {
      const json = JSON.parse(readFileSync(candidate, 'utf8')) as {
        name?: string;
        version?: string;
      };
      if (json.version && json.name?.startsWith(SCOPE_PREFIX)) {
        return json.version;
      }
    }
    const parent = path.dirname(dir);
    if (parent === dir) {
      break;
    }
    dir = parent;
  }
  return '0.2.4';
}

const main = async () => {
  console.log(chalk.green('Welcome to @flowgram-vue/create-app CLI (Vue)'));

  const args = process.argv.slice(2).filter((arg) => !arg.startsWith('-'));
  let templateId: TemplateId | undefined;

  if (!args.length) {
    const { repo } = await inquirer.prompt<{ repo: TemplateId }>([
      {
        type: 'list',
        name: 'repo',
        message: 'Select a Vue demo to create:',
        choices: TEMPLATE_CHOICES,
      },
    ]);
    templateId = repo;
  } else {
    templateId = ALIASES[args[0]];
    if (!templateId) {
      console.error(`Invalid argument. Use one of: ${TEMPLATE_IDS.join(', ')}.`);
      return;
    }
  }

  const folderName = `demo-${templateId}`;
  const templateDir = path.join(templatesRoot(), templateId);
  if (!existsSync(templateDir)) {
    console.error(chalk.red(`Template not found: ${templateDir}`));
    return;
  }

  const targetDir = path.join(process.cwd(), folderName);
  if (existsSync(targetDir)) {
    console.error(chalk.red(`Directory already exists: ${targetDir}`));
    return;
  }

  fs.copySync(templateDir, targetDir);

  const pkgJsonPath = path.join(targetDir, 'package.json');
  const jsonData = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
  jsonData.name = folderName;

  const packageLatestVersion = resolveFlowgramVersion();
  updateFlowGramVersions(jsonData.dependencies, packageLatestVersion);
  updateFlowGramVersions(jsonData.devDependencies, packageLatestVersion);
  fs.writeFileSync(pkgJsonPath, `${JSON.stringify(jsonData, null, 2)}\n`, 'utf-8');

  console.log(chalk.green(`${folderName} Vue demo created successfully!`));
  console.log(chalk.yellow('Run the following commands to start:'));
  console.log(chalk.cyan(`  cd ${folderName}`));
  console.log(chalk.cyan('  npm install'));
  console.log(chalk.cyan('  npm run dev'));
};

const program = new Command();
program.version('1.0.0').description('Create a Vue demo project');
program.parse(process.argv);

main();
