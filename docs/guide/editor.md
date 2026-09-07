# 编辑器

自由布局用 `@flowgram-vue/free-layout-editor`，固定布局用 `@flowgram-vue/fixed-layout-editor`。两者都基于 `@flowgram-vue/editor` 与 `@flowgram-vue/playground-vue`。

## 自由布局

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

`FreeLayoutEditor` 是 Provider + Renderer 的合一组件，适合最小接入；需要工具栏、小地图时用 Provider，把 UI 放进默认插槽。

常用 props：

| Prop | 说明 |
| --- | --- |
| `initialData` | 节点与边的 JSON |
| `nodeRegistries` | 节点类型注册表 |
| `materials.renderDefaultNode` | 默认节点 Vue 组件 |
| `plugins` | 返回插件数组的工厂 |
| `history` | `{ enable: true }` 开启撤销重做 |
| `nodeEngine` | `{ enable: true }` 开启节点表单引擎 |
| `background` | 点阵背景 |

## 固定布局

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

节点在图中的位置由结构决定（顺序、分支、循环），不是自由坐标。

## 样式

```ts
import '@flowgram-vue/free-layout-editor/index.css'
```

固定布局对应 `@flowgram-vue/fixed-layout-editor/index.css`。
