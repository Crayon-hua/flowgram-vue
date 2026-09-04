<script setup lang="ts">
import { createBatchFunction } from '../nodes/batch-function';
import {
  useClientContext,
  useService,
  WorkflowDocument,
  WorkflowDragService,
} from '../editor-bridge';

const cardkeys = ['Node1', 'Node2', 'Condition', 'Chain', 'Tool', 'Twoway', 'Loop', 'Batch'];

const startDragService = useService(WorkflowDragService);
const workflowDocument = useService(WorkflowDocument);
const context = useClientContext();

async function onCardMouseDown(e: MouseEvent, nodeType: string) {
  const type = nodeType.toLowerCase();
  const registry = workflowDocument.getNodeRegistry(type);
  const json = registry.onAdd?.(context);
  const node = await startDragService.startDragCard(type, e, {
    ...json,
    data: {
      title: `New ${nodeType}`,
      content: 'xxxx',
    },
  });
  if (node?.flowNodeType === 'batch') {
    createBatchFunction(node, node.getNodeMeta().position);
  }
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
