# FlowGram.vue

FlowGram 的 Vue 3 移植：可视化流程画布、节点表单、变量作用域链、物料。画布内核仍是 Playground + Layer + inversify，不是 Vue Flow。

- npm 组织：[`@flowgram-vue`](https://www.npmjs.com/org/flowgram-vue)
- 仓库：[Crayon-hua/flowgram-vue](https://github.com/Crayon-hua/flowgram-vue)
- 源项目：[bytedance/flowgram.ai](https://github.com/bytedance/flowgram.ai)

## 安装

```bash
pnpm add @flowgram-vue/free-layout-editor vue
```

脚手架：

```bash
pnpm dlx @flowgram-vue/create-app@latest
```

模板：`free-layout` / `fixed-layout` / `vite` / `playground`。

## 开发

```bash
pnpm install
pnpm dev
```

常用命令：`pnpm build`、`pnpm test`、`pnpm lint`、`pnpm assert-no-react`。

## 发版

第一次本地发 npm：

```bash
pnpm publish:npm -- --dry-run
pnpm publish:npm
```

之后打 `v*` tag 会走 GitHub Actions 发布。
