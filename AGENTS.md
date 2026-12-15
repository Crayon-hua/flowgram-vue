# FlowGram.vue agent guide

This repository is a Vue 3 port of FlowGram (`D:\dev\github-workspace\flowgram.ai-main`). DX follows Orcha (`D:\dev\workspace\smart-workflow-ui`): pnpm workspace, Vite, VitePress. The canvas kernel does **not** follow Orcha: it stays Playground + Layer + inversify.

Read this before converting or adding packages.

## Hard bans

- **No React.** No `react`, `react-dom`, `JSX.Element`, `.tsx` / `.jsx` source, `@types/react`, `@testing-library/react`, or `registerReactComponent`.
- **No Vue Flow.** Do not add `@vue-flow/*`. Do not replace the document/layer model with a `nodes[]` / `edges[]` store.
- **No third-party UI kits.** No `antd`, `ant-design-vue`, `@douyinfe/semi-ui`, `element-plus`, Naive UI.
- **Monaco is allowed** only as the code editor for `@flowgram-vue/coze-editor` (for example `monaco-editor` + a Vue wrapper). Do not use Monaco as a general UI library.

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

The only architectural surgery is in `@flowgram-vue/core`:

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

Folder paths stay FlowGram (`packages/canvas-engine|client|plugins|...`). **npm scope is `@flowgram-vue/*`**, not the official React `@flowgram-vue/*`.

Renames / replacements:

| Source | This repo |
| --- | --- |
| `packages/client/playground-react` (`@flowgram-vue/playground-react`) | `packages/client/playground-vue` (`@flowgram-vue/playground-vue`) |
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

TypeScript + Vue 3. ESLint from `@flowgram-vue/eslint-config`: 2-space indent, semicolons, `eslint-plugin-vue`. File names kebab-case. Components PascalCase.

## Git 提交规范

本仓库使用 [Conventional Commits](https://www.conventionalcommits.org/)：`type(scope): 中文主语`。type / scope 保持英文小写；**subject 必须用中文**（祈使句）。

```
type(scope): 中文主语
```

### type

| type | 用途 |
| --- | --- |
| `feat` | 新功能 |
| `fix` | 修 bug |
| `chore` | 工具、依赖、琐事 |
| `docs` | 文档 |
| `refactor` | 不改行为的结构调整 |
| `test` | 单测 / e2e |
| `build` | 构建与打包 |
| `ci` | CI 流水线 |

`scope` 可选，用短模块/包名（如 `core`、`utils`、`playground`）。跨模块且无清晰边界时可省略。

### subject

- 用中文祈使句，现在时；**不加句号**（`.` / `。`）
- 尽量 ≤72 字符（commitlint header 上限 100）
- **禁止英文-only subject**；专有名词如 Vue、Playground、Layer 可保留在中文句中

### 示例

```
chore: 搭建 pnpm workspace 骨架

feat(core): 将 Layer 渲染改为 Vue

fix(utils): 移除错误的 React peer 依赖
```

### 禁止

- 不要使用 `--no-verify` 跳过 hook
- 不要 `git commit --amend` 别人的提交

本地校验最近一次提交：

```bash
pnpm commitlint
```

也可把待提交文案管道给 commitlint：`echo "docs: 补充中文 git 提交规范" | pnpm exec commitlint`。详见 [CONTRIBUTING.md](CONTRIBUTING.md)。
