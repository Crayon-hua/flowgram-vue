# 脚手架

用 `@flowgram-vue/create-app` 生成可运行的 Vue 3 + Vite 工程。

## 创建

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

或指定模板：

```bash
pnpm dlx @flowgram-vue/create-app@latest free-layout
```

合法模板名：`free-layout`、`fixed-layout`、`vite`、`playground`。

不再提供 Next.js / 旧版兼容模板；对应能力由 `vite` 与仓库内 `apps/demo-nuxt` 覆盖。

## 启动

```bash
cd demo-free-layout
pnpm install
pnpm dev
```

## 模板对照

| 参数 | 生成目录 | 说明 |
| --- | --- | --- |
| `free-layout` | `demo-free-layout` | 自由布局，含节点面板 / 小地图 / 历史 |
| `fixed-layout` | `demo-fixed-layout` | 固定布局，含加减节点与分支 |
| `vite` | `demo-vite` | 最小自由布局 Vite 工程 |
| `playground` | `demo-playground` | 无限画布，不含流程图节点模型 |

模板源码在仓库 `apps/create-app/templates/`，与 `apps/demo-*` 对齐。
