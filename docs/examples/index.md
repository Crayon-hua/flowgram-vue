# 示例

## 在线试玩（无需安装）

- **[自由画布（Coze / AI 工作流风格）](https://crayon-hua.github.io/flowgram-vue/play/free/)** — 含 LLM、条件分支、循环子画布、变量作用域选择器与 TestRun 试运行。
- **[固定布局（审批流 / 自动化风格）](https://crayon-hua.github.io/flowgram-vue/play/fixed/)** — 含自动排版分支、循环块与节点表单联动。

## 本地运行所有示例

仓库 `apps/` 下的 Vue demo 与脚手架模板对应。

| Demo | 说明 | 开发 |
| --- | --- | --- |
| `demo-free-layout-simple` | 自由布局（脚手架 `free-layout`） | `pnpm --filter @flowgram-vue/demo-free-layout-simple dev` |
| `demo-fixed-layout-simple` | 固定布局（脚手架 `fixed-layout`） | `pnpm --filter @flowgram-vue/demo-fixed-layout-simple dev` |
| `demo-vite` | 精简自由布局 | `pnpm --filter @flowgram-vue/demo-vite dev` |
| `demo-playground` | 无限画布 | `pnpm --filter @flowgram-vue/demo-playground dev` |
| `demo-free-layout` | 完整自由布局最佳实践 | `pnpm --filter @flowgram-vue/demo-free-layout dev` |
| `demo-fixed-layout` | 完整固定布局最佳实践 | `pnpm --filter @flowgram-vue/demo-fixed-layout dev` |
| `demo-node-form` | 节点表单 | `pnpm --filter @flowgram-vue/demo-node-form dev` |
| `demo-materials` | 表单物料 | `pnpm --filter @flowgram-vue/demo-materials dev` |
| `playground` | 仓库 playground（端口 5200） | `pnpm dev` |

未迁移：旧的 React 16 demo、Antd 皮肤的 Next.js demo。Next.js 自由布局 demo 由 `apps/demo-nuxt` 替代。
