<script setup lang="ts">
import { nanoid } from 'nanoid';

import { FlowDocument, FlowNodeRenderData, useService } from '../editor-bridge';

const props = defineProps<{
  node: {
    firstChild?: { getData: (k: unknown) => { toggleMouseEnter?: () => void; toggleMouseLeave?: () => void } };
  };
}>();

const nodeData = props.node.firstChild?.getData(FlowNodeRenderData);
const document = useService(FlowDocument);

function addPort() {
  document.addNode({
    id: nanoid(5),
    type: 'custom',
    parent: props.node,
    data: { title: 'Custom', content: 'custom content' },
  });
}
</script>

<template>
  <div
    class="slot-adder"
    @mouseenter="nodeData?.toggleMouseEnter?.()"
    @mouseleave="nodeData?.toggleMouseLeave?.()"
  >
    <button type="button" @click="addPort">+</button>
  </div>
</template>

<style scoped>
.slot-adder {
  display: flex;
  background: #fff;
}
</style>
