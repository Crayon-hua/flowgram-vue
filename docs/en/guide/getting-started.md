# Getting started

FlowGram.vue is the Vue 3 port of FlowGram: a visual flow canvas, node configuration forms, variable scope chains, and ready-to-use materials.

npm packages are `@flowgram-vue/*` (not the official React `@flowgram-vue/*`). The canvas kernel is **Playground + Layer + inversify**, not Vue Flow.

## Install

```bash
pnpm add @flowgram-vue/free-layout-editor vue
```

`vue` is the required host peer.

## Minimal usage

Mount `FreeLayoutEditor` with JSON and node registries:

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

You can also split `FreeLayoutEditorProvider` and `EditorRenderer` to slot in a toolbar, minimap, or node palette. See `apps/demo-vite` and `apps/demo-free-layout-simple` in the repo.

## Capabilities

| Area | Notes |
| :--- | :--- |
| Canvas | Free layout (drag anywhere) and fixed layout (structure owns position) |
| Nodes | Register types via `nodeRegistries`; default node can be a Vue SFC |
| Forms | `formMeta.render` returns a Vue VNode; `Field` binds node data |
| Variables | Scope chain; upstream outputs visible downstream |
| Plugins | Snap, minimap, history, auto-layout — registered through inversify |
| Data | `initialData` is serializable node/edge JSON |

## Scaffold

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

Templates (Next.js and legacy demos dropped):

- `free-layout`
- `fixed-layout`
- `vite`
- `playground`

See [Scaffold](/en/guide/quick-start).

## SSR

The editor is browser-only. Wrap it in a client-only boundary under Nuxt or similar.

## Next

- [Editor](/en/guide/editor)
- [Canvas](/en/guide/canvas)
- [Form](/en/guide/form)
- [Materials](/en/materials/introduction)
