# 插件

插件通过 inversify 注册，在 editor `plugins()` 里创建。

## 自由布局常用

| 包 | 作用 |
| --- | --- |
| `@flowgram.ai/minimap-plugin` | 缩略图 |
| `@flowgram.ai/free-snap-plugin` | 吸附与参考线 |
| `@flowgram.ai/free-lines-plugin` | 连线绘制 |
| `@flowgram.ai/free-auto-layout-plugin` | 自动整理 |
| `@flowgram.ai/free-container-plugin` | 容器 / 子画布 |
| `@flowgram.ai/free-history-plugin` | 自由布局历史 |

```ts
import { createMinimapPlugin } from '@flowgram.ai/minimap-plugin'
import { createFreeSnapPlugin } from '@flowgram.ai/free-snap-plugin'

plugins: () => [
  createMinimapPlugin({ disableLayer: true }),
  createFreeSnapPlugin({ edgeColor: '#00B2B2' }),
]
```

## 固定布局常用

| 包 | 作用 |
| --- | --- |
| `@flowgram.ai/fixed-history-plugin` | 撤销重做 |
| `@flowgram.ai/minimap-plugin` | 缩略图 |
| `@flowgram.ai/group-plugin` | 分组 |

加减号、折叠等 UI 在 `@flowgram.ai/fixed-semi-materials`（已去掉 Semi，改为原生 DOM + CSS）。

## 通用

| 包 | 作用 |
| --- | --- |
| `@flowgram.ai/shortcuts-plugin` | 快捷键 |
| `@flowgram.ai/export-plugin` | 导出 |
| `@flowgram.ai/panel-manager-plugin` | 面板 |
| `@flowgram.ai/i18n-plugin` | 文案 |

自定义 Layer 时，`render()` 必须返回 Vue 组件或 VNode。
