# Plugins

Plugins register through inversify and are created in editor `plugins()`.

## Free layout

| Package | Role |
| --- | --- |
| `@flowgram-vue/minimap-plugin` | Minimap |
| `@flowgram-vue/free-snap-plugin` | Snap / guides |
| `@flowgram-vue/free-lines-plugin` | Edges |
| `@flowgram-vue/free-auto-layout-plugin` | Auto layout |
| `@flowgram-vue/free-container-plugin` | Nested canvas |
| `@flowgram-vue/free-history-plugin` | History |

```ts
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin'
import { createFreeSnapPlugin } from '@flowgram-vue/free-snap-plugin'

plugins: () => [
  createMinimapPlugin({ disableLayer: true }),
  createFreeSnapPlugin({ edgeColor: '#00B2B2' }),
]
```

## Fixed layout

| Package | Role |
| --- | --- |
| `@flowgram-vue/fixed-history-plugin` | Undo / redo |
| `@flowgram-vue/minimap-plugin` | Minimap |
| `@flowgram-vue/group-plugin` | Groups |

Adders and fold UI live in `@flowgram-vue/fixed-semi-materials` (Semi removed; native DOM + CSS).

## Shared

| Package | Role |
| --- | --- |
| `@flowgram-vue/shortcuts-plugin` | Shortcuts |
| `@flowgram-vue/export-plugin` | Export |
| `@flowgram-vue/panel-manager-plugin` | Panels |
| `@flowgram-vue/i18n-plugin` | i18n |

Custom Layers must `render()` a Vue component or VNode.
