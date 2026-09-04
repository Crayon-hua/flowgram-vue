# Migration notes (stub)

FlowGram.vue is a full Vue 3 port of FlowGram. This file records packages and tooling that are **not** carried over, or that change name/path. Later waves fill in details as they land.

## Planned deletions

These exist in `flowgram.ai-main` and will **not** be ported.

| Source | Reason |
| --- | --- |
| `apps/demo-react-16` | React 16 compatibility demo. Covered by `apps/demo-vite`. |
| `apps/demo-nextjs-antd` | Antd-skinned Next.js demo. No UI-kit twin in this repo. |
| `packages/materials/form-antd-materials` | Antd skin of `form-materials`. After dropping component libraries there is no twin package. |
| Rspress (`apps/docs` on `@rspress/core`) | Rspress is React-based. Docs move to repo-root `docs/` on VitePress. |
| Semi (`@douyinfe/semi-ui`, `@douyinfe/semi-icons`) | Kernel never depended on Semi. Materials and demos use native HTML + CSS. `fixed-semi-materials` is copied then stripped of Semi (optional rename to `fixed-vue-materials`). |

## Planned replacements / renames

| Source | Target |
| --- | --- |
| `packages/client/playground-react` (`@flowgram.ai/playground-react`) | `packages/client/playground-vue` (`@flowgram.ai/playground-vue`) |
| `apps/demo-nextjs` | `apps/demo-nuxt` (still no component library) |
| `apps/docs` (Rspress) | `docs/` (VitePress) |
| `coze-editor` React bindings (`@coze-editor/editor/react`) | Monaco + Vue wrapper; public API aligned with the source package |

## Explicitly not used

- `@vue-flow/*` — canvas stays Playground + Layer + inversify
- `antd` / `ant-design-vue` / `element-plus` / Naive UI
- Rush — this repo is a pnpm workspace

Disk-only source app `apps/demo-fixed-layout-animation` (not in Rush) **is** in the workspace and will be ported.
