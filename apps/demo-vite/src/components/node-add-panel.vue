<script setup lang="ts">
import { useService, WorkflowDragService } from '../editor-bridge';

const cardkeys = ['Node1', 'Node2'];
const startDragService = useService(WorkflowDragService);

function onCardMouseDown(e: MouseEvent, nodeType: string) {
  startDragService.startDragCard(nodeType, e, {
    data: {
      title: `New ${nodeType}`,
      content: 'xxxx',
    },
  });
}
</script>

<template>
  <div class="demo-free-sidebar">
    <div
      v-for="nodeType in cardkeys"
      :key="nodeType"
      class="demo-free-card"
      @mousedown="onCardMouseDown($event, nodeType)"
    >
      {{ nodeType }}
    </div>
  </div>
</template>
