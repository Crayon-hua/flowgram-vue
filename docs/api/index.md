# 包一览

包名与源仓一致，目录仍在 `packages/canvas-engine|client|plugins|...`。

## Client

| 包 | 说明 |
| --- | --- |
| `@flowgram-vue/free-layout-editor` | 自由布局编辑器 |
| `@flowgram-vue/fixed-layout-editor` | 固定布局编辑器 |
| `@flowgram-vue/editor` | 编辑器 preset 与公共组件 |
| `@flowgram-vue/playground-vue` | Playground 的 Vue 宿主（原 playground-react） |

## 引擎

| 包 | 说明 |
| --- | --- |
| `@flowgram-vue/core` | Playground / Layer / Pipeline |
| `@flowgram-vue/document` | 文档模型 |
| `@flowgram-vue/renderer` | 节点与连线 Layer |
| `@flowgram-vue/form` / `form-core` / `node` | 表单与节点引擎 |
| `@flowgram-vue/variable-core` / `json-schema` | 变量与 schema |
| `@flowgram-vue/runtime-js` / `runtime-nodejs` | 运行时 |

## 物料

| 包 | 说明 |
| --- | --- |
| `@flowgram-vue/form-materials` | 表单物料（Vue + 原生控件） |
| `@flowgram-vue/fixed-semi-materials` | 固定布局加减/折叠（已去 Semi） |
| `@flowgram-vue/coze-editor` | Monaco Vue 代码编辑 |
| `@flowgram-vue/type-editor` | 类型编辑 |

类型定义从各包 `src/index.ts` 导出。完整 TypeDoc 站点未在本期生成。
