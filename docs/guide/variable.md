# 变量

变量引擎提供作用域约束、结构透视和类型推导，用来管理节点之间的数据流。

## 概念

- **作用域链**：下游节点能看到上游输出，看不到同级或下游。
- **AST / JSON Schema**：变量结构用 schema 描述，选择器按类型过滤。
- **消费**：表单物料（变量选择器、动态值输入）从作用域里插值。

## 打开变量插件

自由/固定布局 editor preset 默认会挂变量相关插件。自定义 playground 时再手动注册 `@flowgram-vue/variable-plugin`。

## 物料侧

常用能力在 `@flowgram-vue/form-materials`：

- `VariableSelector` — 选上游变量路径
- `provideJsonSchemaOutputs` — 按 schema 向下游提供输出
- `autoRenameRef` — 上游改名时重写引用

源码级定制请用 [CLI 同步物料](/guide/cli)，拷贝的是 Vue SFC，不是旧的模板文件。
