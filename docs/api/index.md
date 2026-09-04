# 包一览

包名与源仓一致，目录仍在 `packages/canvas-engine|client|plugins|...`。

## Client

| 包 | 说明 |
| --- | --- |
| `@flowgram.ai/free-layout-editor` | 自由布局编辑器 |
| `@flowgram.ai/fixed-layout-editor` | 固定布局编辑器 |
| `@flowgram.ai/editor` | 编辑器 preset 与公共组件 |
| `@flowgram.ai/playground-vue` | Playground 的 Vue 宿主（原 playground-react） |

## 引擎

| 包 | 说明 |
| --- | --- |
| `@flowgram.ai/core` | Playground / Layer / Pipeline |
| `@flowgram.ai/document` | 文档模型 |
| `@flowgram.ai/renderer` | 节点与连线 Layer |
| `@flowgram.ai/form` / `form-core` / `node` | 表单与节点引擎 |
| `@flowgram.ai/variable-core` / `json-schema` | 变量与 schema |
| `@flowgram.ai/runtime-js` / `runtime-nodejs` | 运行时 |

## 物料

| 包 | 说明 |
| --- | --- |
| `@flowgram.ai/form-materials` | 表单物料（Vue + 原生控件） |
| `@flowgram.ai/fixed-semi-materials` | 固定布局加减/折叠（已去 Semi） |
| `@flowgram.ai/coze-editor` | Monaco Vue 代码编辑 |
| `@flowgram.ai/type-editor` | 类型编辑 |

类型定义从各包 `src/index.ts` 导出。完整 TypeDoc 站点未在本期生成。
