#!/usr/bin/env node
/**
 * Build a publishable package to dist/ (esm + cjs + dts).
 * Vue SFC packages compile through unplugin-vue; types fall back to src shims.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

import { build } from 'tsup';
import vue from 'unplugin-vue/esbuild';
import { compileStyle, parse as parseSfc } from 'vue/compiler-sfc';

const cwd = process.cwd();
const pkgPath = resolve(cwd, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const argv = new Set(process.argv.slice(2));
const fast = argv.has('--fast');
const watch = argv.has('--watch');

function walkHasExt(dir, ext) {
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
      } else if (entry.name.endsWith(ext)) {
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

const EXPORT_HELPER_FN = `(sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
}`;

const STYLE_INJECT_FN = `function styleInject(css) {
  if (!css || typeof document === 'undefined') return;
  const s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);
}`;

function vueExportHelperPlugin() {
  const namespace = 'vue-export-helper';
  return {
    name: namespace,
    setup(buildApi) {
      buildApi.onResolve({ filter: /plugin-vue\/export-helper/ }, () => ({
        path: 'export-helper',
        namespace,
      }));
      buildApi.onLoad({ filter: /.*/, namespace }, () => ({
        contents: `export default ${EXPORT_HELPER_FN};\n`,
        loader: 'js',
      }));
    },
  };
}

function cssFileInjectPlugin() {
  const namespace = 'flowgram-css-inject';
  return {
    name: namespace,
    setup(buildApi) {
      buildApi.onResolve({ filter: /\.css$/ }, (args) => {
        if (/[?&]vue&type=style/.test(args.path)) {
          return undefined;
        }
        const filename = resolve(args.resolveDir || cwd, args.path);
        return {
          path: `${filename}__inject`,
          namespace,
          pluginData: { filename },
        };
      });
      buildApi.onLoad({ filter: /.*/, namespace }, (args) => {
        const filename = args.pluginData?.filename || args.path.replace(/__inject$/, '');
        if (!existsSync(filename)) {
          return { contents: '', loader: 'js' };
        }
        const css = readFileSync(filename, 'utf8');
        return {
          contents: `!(function(){if(typeof document==="undefined")return;var c=${JSON.stringify(
            css
          )};if(!c)return;var s=document.createElement("style");s.textContent=c;document.head.appendChild(s);})();`,
          loader: 'js',
        };
      });
    },
  };
}

function patchDistVirtualImports() {
  const dist = resolve(cwd, 'dist');
  if (!existsSync(dist)) {
    return;
  }
  for (const name of readdirSync(dist)) {
    if (!name.endsWith('.js') && !name.endsWith('.cjs') && !name.endsWith('.mjs')) {
      continue;
    }
    const file = join(dist, name);
    const original = readFileSync(file, 'utf8');
    let next = original.replace(
      /import\s+(\w+)\s+from\s+['"]\u0000\/plugin-vue\/export-helper['"];?/g,
      `const $1 = ${EXPORT_HELPER_FN};`
    );
    next = next.replace(
      /import\s+(\w+)\s+from\s+['"]\/plugin-vue\/export-helper['"];?/g,
      `const $1 = ${EXPORT_HELPER_FN};`
    );
    next = next.replace(
      /(?:var|const|let)\s+(\w+)\s*=\s*require\(['"]\u0000\/plugin-vue\/export-helper['"]\);?/g,
      `const $1 = ${EXPORT_HELPER_FN};`
    );
    next = next.replace(
      /(?:var|const|let)\s+(\w+)\s*=\s*require\(['"]\/plugin-vue\/export-helper['"]\);?/g,
      `const $1 = ${EXPORT_HELPER_FN};`
    );
    next = next.replace(/import\s+styleInject\s+from\s+['"]#style-inject['"];?/g, STYLE_INJECT_FN);
    next = next.replace(
      /import\s+(\w+)\s+from\s+['"]#style-inject['"];?/g,
      `${STYLE_INJECT_FN}\nconst $1 = styleInject;`
    );
    next = next.replace(
      /(?:var|const|let)\s+styleInject\s*=\s*require\(['"]#style-inject['"]\);?/g,
      STYLE_INJECT_FN
    );
    next = next.replace(
      /(?:var|const|let)\s+(\w+)\s*=\s*require\(['"]#style-inject['"]\);?/g,
      `${STYLE_INJECT_FN}\nconst $1 = styleInject;`
    );
    if (next !== original) {
      writeFileSync(file, next);
    }
  }
}

/**
 * tsup's postcss plugin onLoad-matches /\.css$/ before user plugins, and
 * unplugin-vue emits virtual ids like `file.vue?vue&type=style&index=0&lang.css`.
 * Resolve those ids into a namespace whose path does not end in `.css`, then
 * compile + inject the SFC style as JS (Windows cannot open paths containing `?`).
 */
function vueSfcStylePlugin() {
  const namespace = 'vue-sfc-style';
  return {
    name: namespace,
    setup(buildApi) {
      buildApi.onResolve({ filter: /[?&]vue&type=style/ }, (args) => ({
        path: args.path.replace(/&lang\.[^&]+$/, ''),
        namespace,
      }));
      buildApi.onLoad({ filter: /.*/, namespace }, (args) => {
        const id = args.path;
        const qIndex = id.indexOf('?');
        const filename = qIndex === -1 ? id : id.slice(0, qIndex);
        const rawQuery = qIndex === -1 ? '' : id.slice(qIndex + 1);
        const params = new URLSearchParams(rawQuery);
        const index = Number(params.get('index') || '0');
        const scopedHash = params.get('scoped');
        if (!existsSync(filename)) {
          return { contents: '', loader: 'js' };
        }
        const source = readFileSync(filename, 'utf8');
        const { descriptor } = parseSfc(source, { filename });
        const block = descriptor.styles[index];
        if (!block) {
          return { contents: '', loader: 'js' };
        }
        const result = compileStyle({
          source: block.content,
          filename,
          id: `data-v-${scopedHash || '0'}`,
          scoped: Boolean(block.scoped),
        });
        const css = result.code || '';
        return {
          contents: `!(function(){if(typeof document==="undefined")return;var c=${JSON.stringify(
            css
          )};if(!c)return;var s=document.createElement("style");s.textContent=c;document.head.appendChild(s);})();`,
          loader: 'js',
        };
      });
    },
  };
}

const entries = collectEntries();
if (!entries) {
  process.stdout.write(`skip build (no src/index.ts): ${pkg.name}\n`);
  process.exit(0);
}

const srcDir = resolve(cwd, 'src');
const hasVue = walkHasExt(srcDir, '.vue');
const hasCss = walkHasExt(srcDir, '.css');
const shared = {
  entry: entries,
  sourcemap: true,
  splitting: false,
  treeshake: true,
  minify: false,
  external: [/^vue$/, /^@flowgram-vue\//, /^@flowgram\.ai\//],
  skipNodeModulesBundle: true,
};

const esbuildPlugins = [];
if (hasCss) {
  esbuildPlugins.push(cssFileInjectPlugin());
}
if (hasVue) {
  esbuildPlugins.push(vueExportHelperPlugin(), vueSfcStylePlugin(), vue());
}

await build({
  ...shared,
  format: ['esm', 'cjs'],
  clean: !watch,
  dts: false,
  watch,
  injectStyle: false,
  esbuildPlugins,
});

patchDistVirtualImports();

if (!fast && hasVue) {
  writeDtsShims(entries);
} else if (!fast && !watch) {
  try {
    await build({
      ...shared,
      format: ['esm'],
      dts: { only: true },
      clean: false,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    process.stdout.write(`warn: dts failed for ${pkg.name} (${msg}); writing src shims\n`);
    writeDtsShims(entries);
  }
}
