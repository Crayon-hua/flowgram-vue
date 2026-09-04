/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync } from 'fs';
import https from 'https';
import { createRequire } from 'module';
import path from 'path';

import fs from 'fs-extra';
import * as tar from 'tar';

export class LoadedNpmPkg {
  constructor(public name: string, public version: string, public path: string) {}

  get srcPath() {
    return path.join(this.path, 'src');
  }

  get distPath() {
    return path.join(this.path, 'dist');
  }

  protected _packageJson: Record<string, any>;

  get packageJson() {
    if (!this._packageJson) {
      this._packageJson = JSON.parse(readFileSync(path.join(this.path, 'package.json'), 'utf8'));
    }
    return this._packageJson;
  }

  get dependencies(): Record<string, string> {
    return this.packageJson.dependencies;
  }
}

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);

    https
      .get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Download failed: ${response.statusCode}`));
          return;
        }

        response.pipe(file);

        file.on('finish', () => {
          file.close();
          resolve();
        });
      })
      .on('error', (err) => {
        fs.unlink(dest, () => reject(err));
      });

    file.on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

export async function getLatestVersion(packageName: string): Promise<string> {
  return execSync(`npm view ${packageName} version --tag=latest`).toString().trim();
}

function tryLoadLocal(packageName: string): LoadedNpmPkg | undefined {
  try {
    const req = createRequire(path.join(process.cwd(), 'package.json'));
    const pkgJsonPath = req.resolve(`${packageName}/package.json`);
    const pkgDir = path.dirname(pkgJsonPath);
    const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8')) as { version?: string };
    return new LoadedNpmPkg(packageName, pkg.version || '0.0.0', pkgDir);
  } catch {
    return undefined;
  }
}

export async function loadNpm(packageName: string): Promise<LoadedNpmPkg> {
  const local = tryLoadLocal(packageName);
  if (local) {
    return local;
  }

  const packageLatestVersion = await getLatestVersion(packageName);

  const packagePath = path.join(__dirname, `./.download/${packageName}-${packageLatestVersion}`);

  if (existsSync(packagePath)) {
    return new LoadedNpmPkg(packageName, packageLatestVersion, packagePath);
  }

  try {
    const tarballUrl = execSync(`npm view ${packageName}@${packageLatestVersion} dist.tarball`)
      .toString()
      .trim();

    const tempTarballPath = path.join(
      __dirname,
      `./.download/${packageName}-${packageLatestVersion}.tgz`
    );

    fs.ensureDirSync(path.dirname(tempTarballPath));

    await downloadFile(tarballUrl, tempTarballPath);

    fs.ensureDirSync(packagePath);

    await tar.x({
      file: tempTarballPath,
      cwd: packagePath,
      strip: 1,
    });

    fs.unlinkSync(tempTarballPath);

    return new LoadedNpmPkg(packageName, packageLatestVersion, packagePath);
  } catch (error) {
    console.error(`Error downloading or extracting package`);
    console.error(error);
    throw error;
  }
}
