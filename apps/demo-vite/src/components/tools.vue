<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';

import { useClientContext, usePlaygroundTools } from '../editor-bridge';

const { history } = useClientContext();
const tools = usePlaygroundTools();
const canUndo = ref(false);
const canRedo = ref(false);

const disposable = history.undoRedoService.onChange(() => {
  canUndo.value = history.canUndo();
  canRedo.value = history.canRedo();
});
onBeforeUnmount(() => disposable.dispose());
</script>

<template>
  <div class="tools">
    <button type="button" @click="tools.zoomin()">ZoomIn</button>
    <button type="button" @click="tools.zoomout()">ZoomOut</button>
    <button type="button" @click="tools.fitView()">Fitview</button>
    <button type="button" @click="tools.autoLayout()">AutoLayout</button>
    <button type="button" :disabled="!canUndo" @click="history.undo()">Undo</button>
    <button type="button" :disabled="!canRedo" @click="history.redo()">Redo</button>
    <span>{{ Math.floor(tools.zoom * 100) }}%</span>
  </div>
</template>

<style scoped>
.tools {
  position: absolute;
  left: 226px;
  bottom: 16px;
  z-index: 10;
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
