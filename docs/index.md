---
layout: home

hero:
  name: FlowGram.vue
  text: 工作流开发框架
  tagline: 让搭建工作流平台更简单：画布、表单、变量、物料。内核仍是 Playground + Layer + inversify，UI 用 Vue 3。
  actions:
    - theme: brand
      text: 在线试玩（自由画布）
      link: https://crayon-hua.github.io/flowgram-vue/play/free/
    - theme: alt
      text: 固定布局 Demo
      link: https://crayon-hua.github.io/flowgram-vue/play/fixed/
    - theme: alt
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: GitHub
      link: https://github.com/Crayon-hua/flowgram-vue
  image:
    src: /transparent-logo.svg
    alt: FlowGram
features:
  - title: 流程画布
    details: 自由布局与固定布局。节点、连线、平移缩放由 Playground / Layer 驱动，不是 Vue Flow。
  - title: 表单引擎
    details: FormModel 管理节点数据；Field 是 Vue 组件，支持校验、副作用与联动。
  - title: 变量作用域
    details: 作用域链、结构透视、类型推导，约束流程里的数据流转。
  - title: 原生物料
    details: 变量选择器、条件、赋值等用 Vue SFC + 原生 HTML/CSS，不绑 Antd / Semi。
---
