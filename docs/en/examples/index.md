# Examples

## Live Playgrounds (Zero Setup)

- **[Free Layout (Coze / AI Workflow Style)](https://crayon-hua.github.io/flowgram-vue/play/free/)** — LLM nodes, conditional branches, nested loop sub-canvas, typed variable picker, and TestRun execution.
- **[Fixed Layout (Automation / Approval Style)](https://crayon-hua.github.io/flowgram-vue/play/fixed/)** — Structured auto-layout branches, loops, and reactive node forms.

## Run Locally

Vue demos under `apps/` match the create-app templates.

| Demo | Notes | Dev |
| --- | --- | --- |
| `demo-free-layout-simple` | Free layout (`free-layout` template) | `pnpm --filter @flowgram-vue/demo-free-layout-simple dev` |
| `demo-fixed-layout-simple` | Fixed layout (`fixed-layout` template) | `pnpm --filter @flowgram-vue/demo-fixed-layout-simple dev` |
| `demo-vite` | Minimal free layout | `pnpm --filter @flowgram-vue/demo-vite dev` |
| `demo-playground` | Infinite canvas | `pnpm --filter @flowgram-vue/demo-playground dev` |
| `demo-free-layout` | Full free-layout sample | `pnpm --filter @flowgram-vue/demo-free-layout dev` |
| `demo-fixed-layout` | Full fixed-layout sample | `pnpm --filter @flowgram-vue/demo-fixed-layout dev` |
| `demo-node-form` | Node forms | `pnpm --filter @flowgram-vue/demo-node-form dev` |
| `demo-materials` | Form materials | `pnpm --filter @flowgram-vue/demo-materials dev` |
| `playground` | Repo playground (`:5200`) | `pnpm dev` |

Not ported: the React 16 demo and the Antd-skinned Next.js demo. The Next.js free-layout demo is replaced by `apps/demo-nuxt`.
