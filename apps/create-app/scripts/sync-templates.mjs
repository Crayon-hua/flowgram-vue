/**
 * One-shot: copy Vue demos into create-app templates and rewrite for standalone use.
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

const MAPPING = [
  ['apps/demo-free-layout-simple', 'free-layout', 'FlowGram Vue free-layout demo'],
  ['apps/demo-fixed-layout-simple', 'fixed-layout', 'FlowGram Vue fixed-layout demo'],
  ['apps/demo-vite', 'vite', 'FlowGram Vue Vite demo'],
  ['apps/demo-playground', 'playground', 'FlowGram Vue Playground demo'],
];

const SKIP = new Set(['node_modules', 'dist', '.vite', '.turbo']);

function shouldCopy(src) {
  const rel = relative(ROOT, src).replace(/\\/g, '/');
  const parts = rel.split('/');
  if (parts.some((p) => SKIP.has(p))) {
    return false;
  }
  const base = parts[parts.length - 1];
  if (base === 'eslint.config.js') {
    return false;
  }
  return true;
}

const standaloneTsconfig = `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "jsx": "preserve",
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.vue", "vite.config.ts"]
}
`;

function rewritePackageJson(dest, npmName, description) {
  const pkgPath = join(dest, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  pkg.name = npmName;
  pkg.private = true;
  pkg.description = description;
  pkg.license = 'MIT';
  for (const field of ['dependencies', 'devDependencies']) {
    const deps = pkg[field];
    if (!deps) continue;
    delete deps['@flowgram-vue/eslint-config'];
    delete deps['@flowgram-vue/ts-config'];
    for (const [name, version] of Object.entries(deps)) {
      if (typeof version === 'string' && version.startsWith('workspace:')) {
        deps[name] = '0.1.8';
      }
    }
  }
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
}

function rewriteViteConfig(dest) {
  const vitePath = join(dest, 'vite.config.ts');
  if (!existsSync(vitePath)) {
    return;
  }
  writeFileSync(
    vitePath,
    `import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
  },
  resolve: {
    alias: {
      '@': resolve(root, 'src'),
    },
  },
});
`
  );
}

for (const [srcRel, templateId, description] of MAPPING) {
  const src = join(ROOT, srcRel);
  const dest = join(ROOT, 'apps/create-app/templates', templateId);
  if (!existsSync(src)) {
    throw new Error(`Demo source missing: ${src}`);
  }
  if (existsSync(dest)) {
    rmSync(dest, { recursive: true, force: true });
  }
  cpSync(src, dest, {
    recursive: true,
    filter: (entry) => shouldCopy(entry),
  });
  rewritePackageJson(dest, `@flowgram-vue/demo-${templateId}`, description);
  writeFileSync(join(dest, 'tsconfig.json'), standaloneTsconfig);
  rewriteViteConfig(dest);
  writeFileSync(
    join(dest, 'README.md'),
    `# demo-${templateId}

Vue 3 + Vite template for FlowGram.vue.

\`\`\`bash
npm install
npm run dev
\`\`\`
`
  );
  console.log(`template ${templateId} <- ${srcRel}`);
}
