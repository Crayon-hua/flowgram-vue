<div align="center">

<img src="./docs/public/flowgram-logo.svg" alt="FlowGram.vue" width="84" />

# FlowGram.vue

**专为 Vue 3 打造的 AI 工作流可视化编排引擎 —— 完整移植字节跳动 [FlowGram.ai](https://github.com/bytedance/flowgram.ai)（扣子 Coze 同款画布内核），0 React 依赖、0 第三方 UI 组件库绑定。**

[![CI](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/ci.yml/badge.svg)](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/ci.yml)
[![Deploy Docs](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/docs.yml/badge.svg)](https://crayon-hua.github.io/flowgram-vue/)
[![npm version](https://img.shields.io/npm/v/@flowgram-vue/free-layout-editor?color=42b883&label=%40flowgram-vue)](https://www.npmjs.com/org/flowgram-vue)
[![Vue 3](https://img.shields.io/badge/Vue-3.3%2B-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Zero React](https://img.shields.io/badge/React-0%20Deps-brightgreen)](#架构亮点)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

[English](./README.md) | **简体中文**

[🚀 在线试玩（自由画布）](https://crayon-hua.github.io/flowgram-vue/play/free/) · [📐 在线试玩（固定布局）](https://crayon-hua.github.io/flowgram-vue/play/fixed/) · [📖 中文文档](https://crayon-hua.github.io/flowgram-vue/) · [📦 npm 包组织](https://www.npmjs.com/org/flowgram-vue)

</div>

<br />

<div align="center">
  <img src="./docs/public/showcase/free-layout-demo.gif" alt="FlowGram.vue 自由画布实机演示" width="100%" />
</div>

---

## 为什么做 FlowGram.vue？

在 Vue 3 项目里搭建 **Coze / Dify 级别的 AI Agent 工作流编排平台**，远远不止“画节点和连线”这么简单——真正耗时的是**上游变量作用域推导、JSON Schema 类型编辑器、循环嵌套子画布、节点表单校验联动，以及自由/固定双布局切换**。

字节开源的 [FlowGram.ai](https://github.com/bytedance/flowgram.ai)（8.6k+ Star）在架构上非常优秀，但官方版本深度绑定了 React 底层 API（如 `createPortal`）与 Semi UI，Vue 团队往往被迫上微前端或 iframe 才能接入。

**FlowGram.vue** 将整套 FlowGram 架构完整、原生移植到了 **Vue 3 + TypeScript**：

- **真内核移植，不是 `Vue Flow` 套皮**：完整保留 `Playground + Layer + inversify` 画布引擎与文档模型，而非用节点数组状态机重写。
- **100% 零 React 依赖（CI 门禁强校验）**：所有 `.tsx`、Hooks 与 `createPortal` 均重构为 Vue 3 SFC、Composables 与 `Teleport` / `createApp`，每次合并由 `pnpm assert-no-react` 强制检查。
- **零第三方 UI 库锁定**：彻底剥离 `@douyinfe/semi-ui` 与 `antd`，内置表单物料全部使用原生 HTML/CSS + Vue SFC 实现，可直接无缝融入 **Element Plus、Naive UI、Ant Design Vue、Arco Vue 或 Tailwind / Shadcn-vue** 项目。
- **AI 工作流基础设施开箱即用**：内置变量作用域链与类型推导（`@flowgram-vue/variable-core`、`@flowgram-vue/type-editor`）、循环/批处理嵌套子画布、节点表单引擎、小地图、智能吸附、撤销重做历史栈与 Monaco 版 `@flowgram-vue/coze-editor`。

---

## 实机效果与在线体验

<table>
  <tr>
    <td width="50%" align="center">
      <b>自由布局（Coze / AI Agent 工作流风格）</b><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/free/">
        <img src="./docs/public/showcase/free-layout.png" alt="自由布局画布" />
      </a>
      <br />
      <sub>支持循环嵌套子画布、动态增删端口、双向连线、自动排版与小地图</sub><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/free/"><b>▶ 立即在线试玩</b></a>
    </td>
    <td width="50%" align="center">
      <b>固定布局（飞书自动化 / 审批流风格）</b><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/fixed/">
        <img src="./docs/public/showcase/fixed-layout.png" alt="固定布局画布" />
      </a>
      <br />
      <sub>结构化自动排版树、行内加点/加分支、横竖屏布局一键切换</sub><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/fixed/"><b>▶ 立即在线试玩</b></a>
    </td>
  </tr>
</table>

---

## 与 Vue Flow / LogicFlow 的核心定位对比

| 核心能力 | FlowGram.vue | Vue Flow | LogicFlow |
| :--- | :---: | :---: | :---: |
| **自由连线画布（AI Agent / DAG）** | ✅ 原生支持 | ✅ 原生支持 | ✅ 原生支持 |
| **固定结构布局（条件分支 / 审批树 / 循环块）** | ✅ 原生支持 | ❌ 需自行实现 | ⚠️ 部分支持 |
| **嵌套子画布（Loop / Batch 容器）** | ✅ 原生容器引擎 | ⚠️ 需手动维护 | ⚠️ 需手动维护 |
| **变量作用域链 & 类型推导引擎** | ✅ 开箱即用 | ❌ 需自行实现 | ❌ 需自行实现 |
| **节点表单引擎（校验 / 副作用 / 字段联动）** | ✅ 开箱即用 | ❌ 需自行实现 | ❌ 需自行实现 |
| **零 UI 组件库绑定（适配 Element Plus / Naive 等）** | ✅ 原生 CSS | ✅ 原生 CSS | ✅ 原生 CSS |
| **画布内核架构** | `Playground + Layer + inversify` | Store (`nodes[] / edges[]`) | Graph Model |

> **一句话选型建议**：如果你只需要一个轻量通用的节点连线图，选 **Vue Flow**；如果你要在 Vue 3 中构建 **Coze / Dify 级别的 AI 工作流编排平台或自动化流程引擎**，不想花几个月手搓变量作用域、嵌套子画布与节点表单引擎，直接用 **FlowGram.vue**。

---

## 30 秒快速上手

### 方式一：使用脚手架一键创建（推荐）

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

内置 4 套 Vue 3 + Vite 模板：`free-layout` · `fixed-layout` · `vite` · `playground`。

### 方式二：接入已有 Vue 3 项目

```bash
pnpm add @flowgram-vue/free-layout-editor vue
# 或使用固定布局：
pnpm add @flowgram-vue/fixed-layout-editor vue
```

```vue
<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider } from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';

const editorProps = {
  background: true,
  initialData: {
    nodes: [
      { id: 'start_0', type: 'start', meta: { position: { x: 100, y: 120 } }, data: { title: 'Start' } },
      { id: 'end_0', type: 'end', meta: { position: { x: 460, y: 120 } }, data: { title: 'End' } },
    ],
    edges: [{ sourceNodeID: 'start_0', targetNodeID: 'end_0' }],
  },
};
</script>

<template>
  <FreeLayoutEditorProvider v-bind="editorProps">
    <EditorRenderer style="width: 100%; height: 100vh" />
  </FreeLayoutEditorProvider>
</template>
```

---

## 核心包架构（`@flowgram-vue/*`）

| 分层 | 核心包 |
| :--- | :--- |
| **编辑器入口** | `@flowgram-vue/free-layout-editor`, `@flowgram-vue/fixed-layout-editor`, `@flowgram-vue/playground-vue` |
| **画布引擎** | `@flowgram-vue/core`, `@flowgram-vue/document`, `@flowgram-vue/renderer`, `@flowgram-vue/free-layout-core`, `@flowgram-vue/fixed-layout-core` |
| **节点与变量引擎** | `@flowgram-vue/node`, `@flowgram-vue/form`, `@flowgram-vue/variable-core`, `@flowgram-vue/variable-layout`, `@flowgram-vue/json-schema` |
| **物料与代码编辑器** | `@flowgram-vue/form-materials`, `@flowgram-vue/type-editor`, `@flowgram-vue/coze-editor` (Monaco), `@flowgram-vue/fixed-semi-materials` (已去 Semi) |
| **常用插件** | `free-lines-plugin`, `free-snap-plugin`, `free-container-plugin`, `free-auto-layout-plugin`, `minimap-plugin`, `panel-manager-plugin`, `variable-plugin`, `test-run-plugin`, `shortcuts-plugin`, `export-plugin` |
| **脚手架与运行时** | `@flowgram-vue/create-app`, `@flowgram-vue/cli`, `@flowgram-vue/runtime-js`, `@flowgram-vue/runtime-nodejs` |

---

## 架构亮点

- **最小侵入的 Vue 内核焊接**：仅在 `@flowgram-vue/core` 处将 `Layer.render()` 从 React 桥接为 Vue 3 `Component | VNode`，使用 `createApp` + `h()` 挂载图层并用 `Teleport` 承接浮层。
- **与上游保持目录与架构对齐**：Monorepo 包划分与 DI 插件体系和 `bytedance/flowgram.ai` 保持一致，便于持续跟进上游演进。完整迁移清单见 [MIGRATION.md](./MIGRATION.md)。

---

## 本地开发

```bash
pnpm install
pnpm dev              # 启动仓库 Playground（端口 5200）
pnpm build            # 构建全部 workspace 包
pnpm test             # 运行 Vitest 单元测试
pnpm assert-no-react  # 校验全仓零 React 残留
pnpm docs:build:pages # 构建 VitePress 文档站 + 双画布在线试玩静态产物
```

---

## 致谢与协议

- 致谢字节跳动开源项目 [bytedance/flowgram.ai](https://github.com/bytedance/flowgram.ai)。
- 本项目基于 [MIT License](./LICENSE) 开源。

如果 **FlowGram.vue** 帮你省下了在 Vue 3 中从零手搓 AI 工作流画布的时间，欢迎点一个 ⭐ **Star** 支持！
