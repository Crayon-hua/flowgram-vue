<script lang="ts">
import { defineComponent, h, type PropType } from 'vue';
import {
  useNodeRender,
  WorkflowNodeRenderer,
  type WorkflowNodeEntity,
} from '@flowgram-vue/free-layout-editor';

export default defineComponent({
  name: 'DefaultNode',
  props: {
    node: { type: Object as PropType<WorkflowNodeEntity>, required: true },
  },
  setup(props) {
    const nodeRender = useNodeRender(props.node);
    return () =>
      h(
        WorkflowNodeRenderer,
        {
          className: 'playground-node',
          node: props.node,
        },
        {
          default: () =>
            nodeRender.form?.render?.() ??
            h(
              'div',
              { class: 'playground-node-title' },
              String((nodeRender.data as { title?: string } | undefined)?.title ?? nodeRender.type)
            ),
        }
      );
  },
});
</script>
