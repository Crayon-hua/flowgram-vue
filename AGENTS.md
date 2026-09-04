# FlowGram.vue agent guide

This repository is a Vue 3 port of FlowGram (`D:\dev\github-workspace\flowgram.ai-main`). DX follows Orcha (`D:\dev\workspace\smart-workflow-ui`): pnpm workspace, Vite, VitePress. The canvas kernel does **not** follow Orcha: it stays Playground + Layer + inversify.

Read this before converting or adding packages.

## Hard bans

- **No React.** No `react`, `react-dom`, `JSX.Element`, `.tsx` / `.jsx` source, `@types/react`, `@testing-library/react`, or `registerReactComponent`.
- **No Vue Flow.** Do not add `@vue-flow/*`. Do not replace the document/layer model with a `nodes[]` / `edges[]` store.
- **No third-party UI kits.** No `antd`, `ant-design-vue`, `@douyinfe/semi-ui`, `element-plus`, Naive UI.
- **Monaco is allowed** only as the code editor for `@flowgram.ai/coze-editor` (for example `monaco-editor` + a Vue wrapper). Do not use Monaco as a general UI library.

Gate before merge:

```bash
pnpm assert-no-react
```

## Conversion rules

- `*.tsx` components → `*.vue` SFC (`<script setup lang="ts">` preferred).
- React hooks → `composables/use-*.ts`.
- `React.FC` → `defineComponent` or `<script setup>`.
- `createPortal` → `Teleport` (or Vue `createApp` mount for Layer nodes).
- Tests: `@testing-library/react` → `@vue/test-utils` + vitest.
- After copying a package, run `node scripts/strip-react-deps.mjs --only <folder>`.

## Layer / Playground Vue weld

The only architectural surgery is in `@flowgram.ai/core`:

- `Layer.render?(): JSX.Element` → `render?(): Component | VNode | null`.
- `playground.toReactComponent()` → `toVueComponent()`.
- `pipeline-vue-utils.ts`: `createApp` + `h()` mounts Layer `render()` onto `layer.node`; refresh triggers component update.
- `PlaygroundVueRenderer.vue`: `playground.setParent` + `ready()`; default slot `Teleport` to `playground.node`.
- `src/vue/` + `src/composables/` replace `src/react/` + `src/react-hooks/`.
- Materials plugin: `MaterialVueComponent` / `registerVueComponent` (not the React names).

Keep inversify plugins, command/history, and the document model. Do not rewrite the canvas as Vue Flow.

## Copy vs rewrite

- Logic packages: copy with `node scripts/copy-from-flowgram.mjs --only <relative-folder>`, then strip React peers/tests.
- UI packages: copy, then weld to Vue. Do not reimplement from Orcha.
- Source root is hardcoded in `scripts/copy-from-flowgram.mjs`: `D:\dev\github-workspace\flowgram.ai-main`.

## Package taxonomy

Keep `@flowgram.ai/*` names and FlowGram folder paths (`packages/canvas-engine|client|plugins|...`).

Renames / replacements:

| Source | This repo |
| --- | --- |
| `packages/client/playground-react` (`@flowgram.ai/playground-react`) | `packages/client/playground-vue` (`@flowgram.ai/playground-vue`) |
| `apps/demo-nextjs` | `apps/demo-nuxt` (no UI kit) |
| `apps/docs` Rspress | repo-root `docs/` VitePress |
| `packages/materials/fixed-semi-materials` | keep path for copy; drop Semi; native DOM + CSS (optional later rename to `fixed-vue-materials`) |

Deletions are listed in `MIGRATION.md`. Do not recreate them.

## Worktree ownership

Main repo: `D:\dev\workspace\flowgram.vue`. Parallel worktrees must not overlap folders.

```
git worktree add D:\dev\workspace\flowgram.vue-trees\wt-logic-common   wt/logic-common
```

Rules:

- One worktree owns a fixed list of directories. Do not edit outside that list.
- Do not change another package's `package.json` dependencies; the parent agent adjusts cross-package workspace deps at merge.
- Finish a wave's worktrees, merge to `main` in dependency order, then start the next wave.

Suggested ownership (from the port plan):

- Wave 1 `wt-logic-common`: `packages/common/{utils,command,history,history-storage,i18n}`, `config/*`
- Wave 1 `wt-logic-document`: `packages/canvas-engine/document`, `packages/canvas-engine/fixed-layout-core`
- Wave 1 `wt-logic-runtime`: `packages/runtime/{interface,js-core,nodejs}`
- Wave 1 `wt-logic-variable`: `packages/variable-engine/*` (engine first; UI/react subdirs later), `packages/plugins/variable-plugin`
- Wave 2 `wt-core`: `packages/canvas-engine/core` (blocks later UI waves)
- Wave 3: `renderer`, `reactive`+`form`+`form-core`+`node`, `playground-vue`, `free-layout-core`
- Wave 4: split `packages/plugins/*` by canvas / free / fixed / app
- Wave 5: materials (native HTML+CSS; coze-editor Monaco)
- Wave 6: editors + demos + `playground/`
- Wave 7: VitePress `docs/`, `apps/create-app`, `apps/cli`, `e2e/*`

Done when the owned tree has no `.tsx`, no React deps, `ts-check`/`test` pass (or `tsc --noEmit`), and `pnpm assert-no-react` is clean.

## Style

TypeScript + Vue 3. ESLint from `@flowgram.ai/eslint-config`: 2-space indent, semicolons, `eslint-plugin-vue`. File names kebab-case. Components PascalCase.
