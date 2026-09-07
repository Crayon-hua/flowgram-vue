# Form

The node engine owns CRUD, render, validation, effects, and linkage. Data is `FormModel` (same as upstream). UI is Vue `Field` / `Form`.

## Enable

```ts
{
  nodeEngine: {
    enable: true,
  },
}
```

## formMeta

Configure `formMeta` on each node registry:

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

`render` returns a VNode. You can also `h(MyForm)` with an SFC.

## Default node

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

Set `materials: { renderDefaultNode: DefaultNode }`.
