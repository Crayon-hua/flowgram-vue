# 画布

画布引擎负责「点—线」图的绘制与交互：缩放、平移、选中、Layer 刷新。

## 架构

- **Playground**：画布宿主，管理 viewport、交互模式、命令。
- **Layer**：一层可观察的渲染。`render()` 返回 Vue 组件或 VNode，挂到 `layer.node`。
- **Document**：节点/边实体与 JSON 序列化。
- **inversify**：插件与服务注入。不要用 provide/inject 替换这套协议。

Vue 焊点：

- `Layer.render()` 不再返回框架 JSX，而是 `Component | VNode | null`
- `playground.toVueComponent()` 替代旧的 React 入口
- composable：`usePlayground`、`useService`、`useEntities`

## 自由布局 vs 固定布局

| | 自由布局 | 固定布局 |
| --- | --- | --- |
| 节点位置 | 用户拖到任意坐标 | 由树/流程图结构计算 |
| 连线 | 端口之间任意连 | 结构边，通常自动生成 |
| 典型插件 | snap、lines、minimap、auto-layout | drag、history、加减号物料 |

## 不要做的事

- 不要引入 `@vue-flow/*`，也不要把文档模型改成 `nodes[]` / `edges[]` 单 store。
- 不要用 Antd / Semi / Element 做画布控件。
