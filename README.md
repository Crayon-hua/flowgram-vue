<div align="center">

<img src="./docs/public/flowgram-logo.svg" alt="FlowGram.vue" width="84" />

# FlowGram.vue

**A native Vue 3 visual AI workflow engine — porting ByteDance's [FlowGram.ai](https://github.com/bytedance/flowgram.ai) (Coze-style canvas architecture) with zero React and zero UI-kit lock-in.**

[![CI](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/ci.yml/badge.svg)](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/ci.yml)
[![Deploy Docs](https://github.com/Crayon-hua/flowgram-vue/actions/workflows/docs.yml/badge.svg)](https://crayon-hua.github.io/flowgram-vue/)
[![npm version](https://img.shields.io/npm/v/@flowgram-vue/free-layout-editor?color=42b883&label=%40flowgram-vue)](https://www.npmjs.com/org/flowgram-vue)
[![Vue 3](https://img.shields.io/badge/Vue-3.3%2B-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![Zero React](https://img.shields.io/badge/React-0%20Deps-brightgreen)](#architecture-highlights)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**English** | [简体中文](./README.zh-CN.md)

[🚀 Live Playground (Free Layout)](https://crayon-hua.github.io/flowgram-vue/play/free/) · [📐 Fixed Layout Demo](https://crayon-hua.github.io/flowgram-vue/play/fixed/) · [📖 Documentation](https://crayon-hua.github.io/flowgram-vue/) · [📦 npm Packages](https://www.npmjs.com/org/flowgram-vue)

</div>

<br />

<div align="center">
  <img src="./docs/public/showcase/free-layout-demo.gif" alt="FlowGram.vue Free Layout Interactive Demo" width="100%" />
</div>

---

## Why FlowGram.vue?

Modern AI workflow builders (Coze, Dify, Feishu Automation) need far more than basic nodes and edges — they need **typed variable scope chains**, **nested sub-canvas loops**, **reactive node forms**, and **dual Free / Fixed layouts**.

ByteDance's official [FlowGram.ai](https://github.com/bytedance/flowgram.ai) (8.6k+ stars) solved this brilliantly, **but it is deeply coupled to React internals (`createPortal`, React hooks) and Semi UI**.

**FlowGram.vue** brings the complete FlowGram architecture natively to **Vue 3 + TypeScript**:

- **Authentic Kernel, Not a Wrapper**: Keeps FlowGram's `Playground + Layer + inversify` ECS/DI canvas kernel intact — **not** rewritten on top of Vue Flow.
- **100% React-Free (CI-Enforced)**: Every `.tsx`, hook, and `createPortal` is ported to Vue 3 SFCs, composables, and `Teleport` / `createApp`, guarded by `pnpm assert-no-react`.
- **Zero UI-Kit Lock-In**: Stripped `@douyinfe/semi-ui` and `antd` completely. Built-in form materials use clean native HTML/CSS + Vue SFCs, so you can drop it into **Element Plus, Naive UI, Ant Design Vue, Arco Vue, or Tailwind / Shadcn-vue** without style wars.
- **AI Workflow Primitives Out of the Box**: Variable scope & JSON Schema type inference (`@flowgram-vue/variable-core`, `@flowgram-vue/type-editor`), nested Loop/Batch sub-canvases, node form engine, minimap, snap alignment, undo/redo history, and Monaco-based `@flowgram-vue/coze-editor`.

---

## Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <b>Free Layout (Coze / AI Agent Workflow)</b><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/free/">
        <img src="./docs/public/showcase/free-layout.png" alt="Free Layout Canvas" />
      </a>
      <br />
      <sub>Nested loop sub-canvas, dynamic ports, bidirectional edges, auto-layout & minimap</sub><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/free/"><b>▶ Try Free Layout Live</b></a>
    </td>
    <td width="50%" align="center">
      <b>Fixed Layout (Automation / Approval Flow)</b><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/fixed/">
        <img src="./docs/public/showcase/fixed-layout.png" alt="Fixed Layout Canvas" />
      </a>
      <br />
      <sub>Structured auto-layout tree, inline branch/node adders, horizontal & vertical switching</sub><br />
      <a href="https://crayon-hua.github.io/flowgram-vue/play/fixed/"><b>▶ Try Fixed Layout Live</b></a>
    </td>
  </tr>
</table>

---

## FlowGram.vue vs Vue Flow / LogicFlow

| Capability | FlowGram.vue | Vue Flow | LogicFlow |
| :--- | :---: | :---: | :---: |
| **Free-Form Canvas (AI Agent / DAG)** | ✅ Built-in | ✅ Built-in | ✅ Built-in |
| **Fixed Structured Layout (Tree / Branches / Loops)** | ✅ Built-in | ❌ DIY | ⚠️ Partial |
| **Nested Sub-Canvas (Loop / Batch Containers)** | ✅ Native | ⚠️ Manual | ⚠️ Manual |
| **Variable Scope Chain & Type Inference Engine** | ✅ Built-in | ❌ DIY | ❌ DIY |
| **Node Form Engine (Validation / Effects / Linkage)** | ✅ Built-in | ❌ DIY | ❌ DIY |
| **Zero UI-Kit Lock-In (Element Plus / Naive / Tailwind)** | ✅ Native CSS | ✅ Native CSS | ✅ Native CSS |
| **Architecture Kernel** | `Playground + Layer + inversify` | Store (`nodes[] / edges[]`) | Graph Model |

> **TL;DR**: Use **Vue Flow** if you want a lightweight general-purpose node graph. Use **FlowGram.vue** if you are building a **Coze / Dify-grade AI workflow editor or visual automation platform in Vue 3** and don't want to spend months hand-rolling variable scopes, sub-canvases, and form engines.

---

## Quick Start

### Option 1: Scaffold a ready-to-run Vue 3 app (Recommended)

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

Choose from 4 templates: `free-layout` · `fixed-layout` · `vite` · `playground`.

### Option 2: Install into an existing Vue 3 project

```bash
pnpm add @flowgram-vue/free-layout-editor vue
# or for fixed structured layout:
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

## Core Packages (`@flowgram-vue/*`)

| Layer | Packages |
| :--- | :--- |
| **Editors** | `@flowgram-vue/free-layout-editor`, `@flowgram-vue/fixed-layout-editor`, `@flowgram-vue/playground-vue` |
| **Canvas Engine** | `@flowgram-vue/core`, `@flowgram-vue/document`, `@flowgram-vue/renderer`, `@flowgram-vue/free-layout-core`, `@flowgram-vue/fixed-layout-core` |
| **Node & Variable Engine** | `@flowgram-vue/node`, `@flowgram-vue/form`, `@flowgram-vue/variable-core`, `@flowgram-vue/variable-layout`, `@flowgram-vue/json-schema` |
| **Materials & Code Editor** | `@flowgram-vue/form-materials`, `@flowgram-vue/type-editor`, `@flowgram-vue/coze-editor` (Monaco), `@flowgram-vue/fixed-semi-materials` (Semi-stripped) |
| **Plugins** | `free-lines-plugin`, `free-snap-plugin`, `free-container-plugin`, `free-auto-layout-plugin`, `minimap-plugin`, `panel-manager-plugin`, `variable-plugin`, `test-run-plugin`, `shortcuts-plugin`, `export-plugin` |
| **CLI & Runtime** | `@flowgram-vue/create-app`, `@flowgram-vue/cli`, `@flowgram-vue/runtime-js`, `@flowgram-vue/runtime-nodejs` |

---

## Architecture Highlights

- **Single-point Vue Weld**: Only `@flowgram-vue/core` bridges `Layer.render()` from React to Vue 3 (`Component | VNode`), mounting layers via `createApp` + `h()` and routing overlays through Vue `Teleport`.
- **Upstream Alignment**: Folder layout, DI plugin architecture, and package boundaries mirror `bytedance/flowgram.ai` so upstream improvements remain straightforward to track. See [MIGRATION.md](./MIGRATION.md) for the full port map.

---

## Local Development

```bash
pnpm install
pnpm dev              # Start repo playground (:5200)
pnpm build            # Build all workspace packages
pnpm test             # Run Vitest suites
pnpm assert-no-react  # Verify zero React dependencies across the monorepo
pnpm docs:build:pages # Build VitePress docs + embedded live playgrounds
```

---

## Credits & License

- Ported with gratitude from ByteDance's [bytedance/flowgram.ai](https://github.com/bytedance/flowgram.ai).
- Licensed under the [MIT License](./LICENSE).

If **FlowGram.vue** saves you weeks of building a Vue 3 AI workflow canvas, please consider giving it a ⭐ **Star**!
