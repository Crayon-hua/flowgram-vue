# 表单

节点表单由节点引擎维护：增删查改、渲染、校验、副作用、联动。数据层是 `FormModel`（与源仓一致），UI 是 Vue 的 `Field` / `Form`。

## 开启节点引擎

```ts
{
  nodeEngine: {
    enable: true,
  },
}
```

## formMeta

每个节点类型在 `nodeRegistries` 上配置 `formMeta`：

```ts
import { h } from 'vue'
import { Field, ValidateTrigger } from '@flowgram-vue/form'
import type { FieldRenderProps } from '@flowgram-vue/form'

formMeta: {
  validateTrigger: ValidateTrigger.onChange,
  validate: {
    content: ({ value }: { value: string }) => (value ? undefined : 'Content is required'),
  },
  render: () =>
    h(Field, { name: 'title' }, {
      default: ({ field }: FieldRenderProps<string>) =>
        h('div', { class: 'node-title' }, field.value),
    }),
}
```

`render` 返回 VNode。也可以写成 Vue SFC，再用 `h(MyForm)` 挂进去。

## 默认节点

把节点外壳做成 SFC，内部调用 `form.render()`：

```vue
<script lang="ts">
import { defineComponent, h, type PropType } from 'vue'
import {
  useNodeRender,
  WorkflowNodeRenderer,
  type WorkflowNodeEntity,
} from '@flowgram-vue/free-layout-editor'

export default defineComponent({
  name: 'DefaultNode',
  props: {
    node: { type: Object as PropType<WorkflowNodeEntity>, required: true },
  },
  setup(props) {
    const nodeRender = useNodeRender(props.node)
    return () =>
      h(WorkflowNodeRenderer, { node: props.node }, {
        default: () => nodeRender.form?.render?.(),
      })
  },
})
</script>
```

在 editor props 里：`materials: { renderDefaultNode: DefaultNode }`。
