/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import fs from 'fs';
import path from 'path';

import { traverseRecursiveTsFiles } from '../utils/ts-file';
import { SyncMaterialContext } from './types';

/** Vue is a peer of form-materials; do not add it as a copied material dependency. */
function isVuePeerImport(source: string): boolean {
  return source === 'vue' || source.startsWith('vue/') || source.startsWith('@vue/');
}

interface CopyMaterialReturn {
  packagesToInstall: string[];
}

export const copyMaterials = (ctx: SyncMaterialContext): CopyMaterialReturn => {
  const { selectedMaterials, project, formMaterialPkg, targetFormMaterialRoot } = ctx;
  const formMaterialDependencies = formMaterialPkg.dependencies;
  const packagesToInstall: Set<string> = new Set();

  for (const material of selectedMaterials) {
    const sourceDir: string = material.sourceDir;
    const targetDir: string = path.join(targetFormMaterialRoot, material.type, material.name);

    fs.cpSync(sourceDir, targetDir, { recursive: true });

    for (const file of traverseRecursiveTsFiles(targetDir)) {
      for (const importDeclaration of file.imports) {
        const { source } = importDeclaration;

        if (source.startsWith('@/')) {
          // is inner import
          console.log(`Replace Import from ${source} to @flowgram-vue/form-materials`);
          file.replaceImport(
            [importDeclaration],
            [{ ...importDeclaration, source: '@flowgram-vue/form-materials' }]
          );
          packagesToInstall.add(`@flowgram-vue/form-materials@${project.flowgramVersion}`);
        } else if (!source.startsWith('.') && !isVuePeerImport(source)) {
          // check if is in form material dependencies
          const [dep, version] =
            Object.entries(formMaterialDependencies).find(([_key]) => source.startsWith(_key)) ||
            [];
          if (!dep) {
            continue;
          }
          if (dep.startsWith('@flowgram-vue/')) {
            packagesToInstall.add(`${dep}@${project.flowgramVersion}`);
          } else {
            packagesToInstall.add(`${dep}@${version}`);
          }
        }
      }
    }
  }

  return {
    packagesToInstall: [...packagesToInstall],
  };
};
