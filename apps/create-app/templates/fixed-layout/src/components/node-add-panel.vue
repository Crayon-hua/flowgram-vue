<script setup lang="ts">
import { nanoid } from 'nanoid';

import { nodeRegistries } from '../node-registries';
import { useAddNode } from '../composables/use-add-node';
import { useStartDragNode } from '../editor-bridge';

const { startDrag } = useStartDragNode();
const { handleAdd, handleAddBranch } = useAddNode();

function onRegistryMouseDown(e: MouseEvent, registry: (typeof nodeRegistries)[number]) {
  e.stopPropagation();
  const nodeAddData = registry.onAdd?.();
  return startDrag(
    e,
    {
      dragJSON: nodeAddData,
      onCreateNode: async (json: unknown, dropNode: unknown) => handleAdd(json, dropNode),
    },
    { disableDragScroll: true }
  );
}

function onBranchMouseDown(e: MouseEvent) {
  e.stopPropagation();
  return startDrag(
    e,
    {
      dragJSON: {
        id: `branch_${nanoid(5)}`,
        type: 'block',
        data: { title: 'New Branch', content: '' },
      },
      isBranch: true,
      onCreateNode: async (json: unknown, dropNode: unknown) => handleAddBranch(json, dropNode),
    },
    { disableDragScroll: true }
  );
}
</script>

<template>
  <div class="demo-fixed-sidebar">
    <div
      v-for="registry in nodeRegistries"
      :key="registry.type"
      class="demo-fixed-card"
      @mousedown="onRegistryMouseDown($event, registry)"
    >
      {{ registry.type }}
    </div>
    <div class="demo-fixed-card" @mousedown="onBranchMouseDown">branch</div>
  </div>
</template>
