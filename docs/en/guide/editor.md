# Editor

Free layout: `@flowgram-vue/free-layout-editor`. Fixed layout: `@flowgram-vue/fixed-layout-editor`. Both sit on `@flowgram-vue/editor` and `@flowgram-vue/playground-vue`.

## Free layout

```vue
<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider } from '@flowgram-vue/free-layout-editor'
import '@flowgram-vue/free-layout-editor/index.css'
</script>

<template>
  <FreeLayoutEditorProvider :initial-data="json" :node-registries="regs" background>
    <EditorRenderer />
  </FreeLayoutEditorProvider>
</template>
```

`FreeLayoutEditor` combines Provider + Renderer. Use the Provider when you need slots for tools or a minimap.

| Prop | Notes |
| --- | --- |
| `initialData` | Node/edge JSON |
| `nodeRegistries` | Node type table |
| `materials.renderDefaultNode` | Default node Vue component |
| `plugins` | Factory returning plugins |
| `history` | `{ enable: true }` |
| `nodeEngine` | `{ enable: true }` for node forms |
| `background` | Dot grid |

## Fixed layout

```vue
<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider } from '@flowgram-vue/fixed-layout-editor'
import '@flowgram-vue/fixed-layout-editor/index.css'
</script>

<template>
  <FixedLayoutEditorProvider :initial-data="json" :node-registries="regs" background>
    <EditorRenderer />
  </FixedLayoutEditorProvider>
</template>
```

Node position comes from structure (sequence, branch, loop), not free coordinates.

## CSS

```ts
import '@flowgram-vue/free-layout-editor/index.css'
```
