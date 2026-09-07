# 物料

`@flowgram-vue/form-materials` 提供变量选择器、条件行、赋值、JSON Schema 编辑、代码/提示词编辑器等。实现是 **Vue SFC + 原生 HTML/CSS**，不依赖 Antd / Semi。

## 包引用

```bash
pnpm add @flowgram-vue/form-materials
```

```ts
import { VariableSelector, JsonSchemaEditor } from '@flowgram-vue/form-materials'
```

## 同步源码

要改样式或逻辑时，用 CLI 把 SFC 拷进项目：

```bash
pnpm dlx @flowgram-vue/cli@latest materials
```

成功后目录为 `src/form-materials/...`。详见 [CLI](/guide/cli)。

## 按场景查找

**出入参**

- 入参：`InputsValues`、`InputsValuesTree`
- 出参：`JsonSchemaEditor`
- 出参变量：`provideJsonSchemaOutputs`
- 校验：`validateFlowValue`

**代码 / 大模型**

- `CodeEditor`（Monaco Vue 封装）
- `PromptEditor`、`PromptEditorWithVariables`

**条件 / 赋值**

- `ConditionRow`、`AssignRow`、`AssignRows`

**变量选择**

- `VariableSelector`、`DynamicValueInput`、`TypeSelector`

`form-antd-materials` 不迁移。代码编辑只用 Monaco，不当通用 UI 库。
