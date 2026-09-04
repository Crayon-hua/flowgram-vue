# Plugins

Plugins register through inversify and are created in editor `plugins()`.

## Free layout

| Package | Role |
| --- | --- |
| `@flowgram.ai/minimap-plugin` | Minimap |
| `@flowgram.ai/free-snap-plugin` | Snap / guides |
| `@flowgram.ai/free-lines-plugin` | Edges |
| `@flowgram.ai/free-auto-layout-plugin` | Auto layout |
| `@flowgram.ai/free-container-plugin` | Nested canvas |
| `@flowgram.ai/free-history-plugin` | History |

```ts
import { createMinimapPlugin } from '@flowgram.ai/minimap-plugin'
import { createFreeSnapPlugin } from '@flowgram.ai/free-snap-plugin'

plugins: () => [
  createMinimapPlugin({ disableLayer: true }),
  createFreeSnapPlugin({ edgeColor: '#00B2B2' }),
]
```

## Fixed layout

| Package | Role |
| --- | --- |
| `@flowgram.ai/fixed-history-plugin` | Undo / redo |
| `@flowgram.ai/minimap-plugin` | Minimap |
| `@flowgram.ai/group-plugin` | Groups |

Adders and fold UI live in `@flowgram.ai/fixed-semi-materials` (Semi removed; native DOM + CSS).

## Shared

| Package | Role |
| --- | --- |
| `@flowgram.ai/shortcuts-plugin` | Shortcuts |
| `@flowgram.ai/export-plugin` | Export |
| `@flowgram.ai/panel-manager-plugin` | Panels |
| `@flowgram.ai/i18n-plugin` | i18n |

Custom Layers must `render()` a Vue component or VNode.
