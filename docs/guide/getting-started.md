# 快速上手

FlowGram.vue 是 FlowGram 的 Vue 3 移植：可视化流程画布、节点配置表单、变量作用域链，以及开箱即用的物料。

npm 包名是 `@flowgram-vue/*`（避开官方 React 的 `@flowgram-vue/*`）。画布内核是 **Playground + Layer + inversify**，不是 Vue Flow。

## 安装

```bash
pnpm add @flowgram-vue/free-layout-editor vue
```

`vue` 是宿主必须提供的 peer。

## 最小用法

用 `FreeLayoutEditor` 挂一份 JSON 和节点注册表：

```vue
<script setup lang="ts">
import { FreeLayoutEditor } from '@flowgram-vue/free-layout-editor'
import type { WorkflowJSON } from '@flowgram-vue/free-layout-core'
import type { WorkflowNodeRegistry } from '@flowgram-vue/free-layout-core'
import '@flowgram-vue/free-layout-editor/index.css'

const json: WorkflowJSON = {
  nodes: [
    {
      id: 'start_0',
      type: 'start',
      meta: { position: { x: 0, y: 0 } },
      data: { title: 'Start' },
    },
    {
      id: 'end_0',
      type: 'end',
      meta: { position: { x: 400, y: 0 } },
      data: { title: 'End' },
    },
  ],
  edges: [{ sourceNodeID: 'start_0', targetNodeID: 'end_0' }],
}

const regs: WorkflowNodeRegistry[] = [
  { type: 'start', meta: { isStart: true, defaultPorts: [{ type: 'output' }] } },
  { type: 'end', meta: { defaultPorts: [{ type: 'input' }] } },
]
</script>

<template>
  <FreeLayoutEditor :initial-data="json" :node-registries="regs" />
</template>
```

也可以拆开用 `FreeLayoutEditorProvider` + `EditorRenderer`，在插槽里放工具栏、小地图、节点面板。更完整的例子见仓库 `apps/demo-vite` 与 `apps/demo-free-layout-simple`。

## 能力

| 能力 | 说明 |
| :--- | :--- |
| 画布 | 自由布局（任意拖拽连线）与固定布局（结构决定位置） |
| 节点 | `nodeRegistries` 注册类型；默认节点可用 Vue SFC |
| 表单 | `formMeta.render` 返回 Vue VNode；`Field` 绑定节点数据 |
| 变量 | 作用域链，上游输出对下游可见 |
| 插件 | 吸附、小地图、历史、自动布局等，经 inversify 注册 |
| 数据 | `initialData` 为可序列化的节点/边 JSON |

## 脚手架

推荐先用官方模板看完整工程：

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

可选模板（已去掉 Next.js 与旧版兼容 demo）：

- `free-layout` — 自由布局
- `fixed-layout` — 固定布局
- `vite` — 精简 Vite 示例
- `playground` — 无限画布 Playground

详见 [脚手架](/guide/quick-start)。

## 服务端渲染

编辑器只能在浏览器里跑。Nuxt 等 SSR 环境请用客户端-only 包裹。

## 下一步

- [编辑器](/guide/editor) — Provider、物料、历史
- [画布](/guide/canvas) — Layer / Playground
- [表单](/guide/form) — Field 与 formMeta
- [物料](/materials/introduction) — 用 CLI 把 Vue SFC 同步进项目
