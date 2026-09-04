<script setup lang="ts">
import { computed } from 'vue';

import { useClientContext, useNodeRender } from '../editor-bridge';

const props = defineProps<{ node: { id?: string } }>();

const ctx = useClientContext();
const nodeRender = useNodeRender();
const form = nodeRender.form;

const nodeStyle = computed(() => ({
  opacity: nodeRender.dragging ? 0.3 : 1,
  ...(nodeRender.isBlockOrderIcon || nodeRender.isBlockIcon ? { width: '260px' } : {}),
}));

function onMouseDown(e: MouseEvent) {
  nodeRender.startDrag(e);
  e.stopPropagation();
}

function onDelete() {
  ctx.operation.deleteNode(nodeRender.node);
}
</script>

<template>
  <div
    class="demo-fixed-node"
    :style="nodeStyle"
    @mouseenter="nodeRender.onMouseEnter"
    @mouseleave="nodeRender.onMouseLeave"
    @mousedown="onMouseDown"
  >
    <button
      v-if="!nodeRender.readonly"
      type="button"
      class="delete-btn"
      aria-label="Delete node"
      @click="onDelete"
    >
      ×
    </button>
    <component :is="() => form?.render?.()" />
  </div>
</template>

<style scoped>
.delete-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}
</style>
