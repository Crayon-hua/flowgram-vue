/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import fs from 'fs';
import path from 'path';

import { extractNamedExports } from './export';
import { File, traverseRecursiveFilePaths } from './file';
import { assembleImport, ImportDeclaration, traverseFileImports } from './import';

const SOURCE_EXTS = ['.ts', '.mts', '.vue'];

function isSourceFile(filePath: string): boolean {
  return SOURCE_EXTS.some((ext) => filePath.endsWith(ext) && !filePath.endsWith('.d.ts'));
}

/** Pull `<script>` blocks from a Vue SFC so import/export scanners ignore template/style. */
export function scriptSourceOf(filePath: string, content: string): string {
  if (!filePath.endsWith('.vue')) {
    return content;
  }
  const blocks: string[] = [];
  const re = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(content)) !== null) {
    blocks.push(match[1]);
  }
  return blocks.join('\n');
}

class TsFile extends File {
  exports: {
    values: string[];
    types: string[];
  } = {
    values: [],
    types: [],
  };

  imports: ImportDeclaration[] = [];

  get allExportNames() {
    return [...this.exports.values, ...this.exports.types];
  }

  constructor(filePath: string, root?: string) {
    super(filePath, root);

    const script = scriptSourceOf(filePath, fs.readFileSync(filePath, 'utf-8'));
    this.exports = extractNamedExports(script);
    this.imports = Array.from(traverseFileImports(script));
  }

  addImport(importDeclarations: ImportDeclaration[]) {
    importDeclarations.forEach((importDeclaration) => {
      importDeclaration.statement = assembleImport(importDeclaration);
    });
    // add in last import statement
    this.replace((content) => {
      const lastImportStatement = this.imports[this.imports.length - 1];
      return content.replace(
        lastImportStatement.statement,
        `${lastImportStatement?.statement}\n${importDeclarations.map((item) => item.statement)}\n`
      );
    });
    this.imports.push(...importDeclarations);
  }

  removeImport(importDeclarations: ImportDeclaration[]) {
    this.replace((content) =>
      importDeclarations.reduce((prev, cur) => prev.replace(cur.statement, ''), content)
    );
    this.imports = this.imports.filter((item) => !importDeclarations.includes(item));
  }

  replaceImport(oldImports: ImportDeclaration[], newImports: ImportDeclaration[]) {
    newImports.forEach((importDeclaration) => {
      importDeclaration.statement = assembleImport(importDeclaration);
    });
    this.replace((content) => {
      oldImports.forEach((oldImport, idx) => {
        const replaceTo = newImports[idx];
        if (replaceTo) {
          content = content.replace(oldImport.statement, replaceTo.statement);
          this.imports.map((_import) => {
            if (_import.statement === oldImport.statement) {
              _import = replaceTo;
            }
          });
        } else {
          content = content.replace(oldImport.statement, '');
          this.imports = this.imports.filter(
            (_import) => _import.statement !== oldImport.statement
          );
        }
      });

      const restNewImports = newImports.slice(oldImports.length);
      if (restNewImports.length > 0) {
        const lastImportStatement = newImports[oldImports.length - 1].statement;
        content = content.replace(
          lastImportStatement,
          `${lastImportStatement}
${restNewImports.map((item) => item.statement).join('\n')}
`
        );
      }
      this.imports.push(...restNewImports);

      return content;
    });
  }
}

export function* traverseRecursiveTsFiles(folder: string): Generator<TsFile> {
  for (const filePath of traverseRecursiveFilePaths(folder)) {
    if (isSourceFile(filePath)) {
      yield new TsFile(filePath, folder);
    }
  }
}

export function getIndexTsFile(folder: string): TsFile | undefined {
  const files = fs.readdirSync(folder);
  const preferred = ['index.ts', 'index.mts', 'index.vue'];
  for (const name of preferred) {
    if (files.includes(name)) {
      return new TsFile(path.join(folder, name), folder);
    }
  }
  return undefined;
}
