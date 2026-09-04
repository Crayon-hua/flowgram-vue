<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { defineComponent, h, type PropType } from 'vue';

import { useNodeRender, WorkflowNodeRenderer, type WorkflowNodeEntity } from '../editor-bridge';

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
        { className: 'demo-free-node', node: props.node },
        { default: () => nodeRender.form?.render?.() }
      );
  },
});
</script>
