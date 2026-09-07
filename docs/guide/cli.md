# CLI

`@flowgram-vue/cli` 把 `@flowgram-vue/form-materials` 里的 Vue SFC 同步进你的项目，便于改文案、样式和逻辑。

## 同步物料

```bash
pnpm dlx @flowgram-vue/cli@latest materials
```

指定物料：

```bash
pnpm dlx @flowgram-vue/cli@latest materials components/variable-selector
```

多选：

```bash
pnpm dlx @flowgram-vue/cli@latest materials --select-multiple
```

拷贝默认落到 `src/form-materials/<type>/<name>`。CLI 会扫描 `.ts` / `.vue` 的 import（只解析 SFC 的 `<script>`），把内部 `@/` 改成包名，并把 `vue` 当作 peer 跳过。

把项目里对 `@flowgram-vue/form-materials` 的 named import 改成本地路径：

```bash
pnpm dlx @flowgram-vue/cli@latest materials components/variable-selector --refresh-project-imports
```

## 查找已用物料

```bash
pnpm dlx @flowgram-vue/cli@latest find-used-materials
```

## 升级版本

```bash
pnpm dlx @flowgram-vue/cli@latest update-version
```

会改当前工程所有 `package.json` 里的 `@flowgram-vue/*` 版本。

## 脚手架

```bash
pnpm dlx @flowgram-vue/cli@latest create-app free-layout
```

与 `@flowgram-vue/create-app` 相同，模板只有 Vue：`free-layout` / `fixed-layout` / `vite` / `playground`。
