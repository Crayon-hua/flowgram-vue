<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, type PropType } from 'vue';

import { useNodeRender, WorkflowNodeRenderer } from '../editor-bridge';

export default defineComponent({
  name: 'DefaultNode',
  props: {
    node: { type: Object as PropType<unknown>, required: true },
  },
  setup(props) {
    const nodeRender = useNodeRender?.() ?? { form: undefined };
    return () => {
      if (typeof WorkflowNodeRenderer !== 'function') {
        return h('div', { class: 'demo-free-node' }, 'node');
      }
      return h(
        WorkflowNodeRenderer,
        { class: 'demo-free-node', node: props.node },
        { default: () => nodeRender.form?.render?.() }
      );
    };
  },
});
</script>
