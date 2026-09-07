# 插件

插件通过 inversify 注册，在 editor `plugins()` 里创建。

## 自由布局常用

| 包 | 作用 |
| --- | --- |
| `@flowgram-vue/minimap-plugin` | 缩略图 |
| `@flowgram-vue/free-snap-plugin` | 吸附与参考线 |
| `@flowgram-vue/free-lines-plugin` | 连线绘制 |
| `@flowgram-vue/free-auto-layout-plugin` | 自动整理 |
| `@flowgram-vue/free-container-plugin` | 容器 / 子画布 |
| `@flowgram-vue/free-history-plugin` | 自由布局历史 |

```ts
import { createMinimapPlugin } from '@flowgram-vue/minimap-plugin'
import { createFreeSnapPlugin } from '@flowgram-vue/free-snap-plugin'

plugins: () => [
  createMinimapPlugin({ disableLayer: true }),
  createFreeSnapPlugin({ edgeColor: '#00B2B2' }),
]
```

## 固定布局常用

| 包 | 作用 |
| --- | --- |
| `@flowgram-vue/fixed-history-plugin` | 撤销重做 |
| `@flowgram-vue/minimap-plugin` | 缩略图 |
| `@flowgram-vue/group-plugin` | 分组 |

加减号、折叠等 UI 在 `@flowgram-vue/fixed-semi-materials`（已去掉 Semi，改为原生 DOM + CSS）。

## 通用

| 包 | 作用 |
| --- | --- |
| `@flowgram-vue/shortcuts-plugin` | 快捷键 |
| `@flowgram-vue/export-plugin` | 导出 |
| `@flowgram-vue/panel-manager-plugin` | 面板 |
| `@flowgram-vue/i18n-plugin` | 文案 |

自定义 Layer 时，`render()` 必须返回 Vue 组件或 VNode。
