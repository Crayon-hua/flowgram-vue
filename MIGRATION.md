# Migration notes

FlowGram.vue is a completed Vue 3 port of FlowGram. This file lists what was **dropped** versus what **landed** (including renames). The canvas kernel stays Playground + Layer + inversify.

## Dropped (not ported)

These exist in `flowgram.ai-main` and have **no** package in this repo.

| Source | Reason |
| --- | --- |
| `apps/demo-react-16` | React 16 compatibility demo. Covered by `apps/demo-vite`. |
| `apps/demo-nextjs-antd` | Antd-skinned Next.js demo. No UI-kit twin. |
| `packages/materials/form-antd-materials` | Antd skin of `form-materials`. No component-library twin. |
| `packages/client/playground-react` | Replaced by `playground-vue` (see below). |
| `apps/docs` (Rspress / `@rspress/core`) | React docs site. Replaced by repo-root `docs/` (VitePress). |
| `apps/demo-nextjs` | Replaced by `apps/demo-nuxt`. |

Semi (`@douyinfe/semi-ui`, `@douyinfe/semi-icons`) is not a dependency. Kernel never needed it. Materials and demos use native HTML + CSS. `packages/materials/fixed-semi-materials` **is** ported with Semi stripped (path kept; optional later rename to `fixed-vue-materials`).

## npm scope

Publishable packages use **`@flowgram-vue/*` at `0.2.2+`**. Do not publish onto the official React `@flowgram-vue/*` names. Pack/publish with **pnpm** so `publishConfig.exports` points at `dist/` and `workspace:*` is rewritten to the package version.

## Completed replacements

| Source | This repo |
| --- | --- |
| `packages/client/playground-react` (`@flowgram-vue/playground-react`) | `packages/client/playground-vue` (`@flowgram-vue/playground-vue`) |
| `apps/demo-nextjs` | `apps/demo-nuxt` (still no component library) |
| `apps/docs` (Rspress) | `docs/` (VitePress) |
| `coze-editor` React bindings (`@coze-editor/editor/react`) | Monaco + Vue wrapper; public API aligned with the source package |
| `create-app` Next.js / React templates | Vue 3 + Vite templates: `free-layout`, `fixed-layout`, `vite`, `playground` |
| CLI materials scan (TSX / React) | Vue SFC scan and copy |
| e2e Playwright suites | Aligned to Vue `demo-*-simple` apps |

## Completed (ported in place)

Same folder as the source; npm name is `@flowgram-vue/<pkg>` (source was `@flowgram-vue/<pkg>`), welded off React:

- `packages/canvas-engine/{core,document,renderer,fixed-layout-core,free-layout-core}`
- `packages/node-engine/{node,form,form-core}`
- `packages/variable-engine/{variable-core,variable-layout,json-schema}`
- `packages/runtime/{interface,js-core,nodejs}`
- `packages/common/{utils,reactive,command,history,history-storage,i18n}`
- `packages/client/{editor,fixed-layout-editor,free-layout-editor}`
- `packages/materials/{form-materials,type-editor,coze-editor,fixed-semi-materials}`
- `packages/plugins/*` (all source plugins)
- `apps/{cli,create-app,demo-vite,demo-playground,demo-node-form,demo-materials,demo-free-layout,demo-free-layout-simple,demo-fixed-layout,demo-fixed-layout-simple,demo-fixed-layout-animation}`
- `e2e/{free-layout,fixed-layout}`
- `playground/` (repo playground app)

Disk-only source app `apps/demo-fixed-layout-animation` (not in Rush) **is** in this workspace.

## Explicitly not used

- `@vue-flow/*` — canvas stays Playground + Layer + inversify
- `antd` / `ant-design-vue` / `element-plus` / Naive UI
- Rush — this repo is a pnpm workspace
