<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';

import { useClientContext, usePlaygroundTools, useRefresh } from '../editor-bridge';

const { history, playground } = useClientContext();
const tools = usePlaygroundTools();
const refresh = useRefresh?.() ?? (() => undefined);
const canUndo = ref(false);
const canRedo = ref(false);

const d1 = history.undoRedoService.onChange(() => {
  canUndo.value = history.canUndo();
  canRedo.value = history.canRedo();
});
const d2 = playground.config.onReadonlyOrDisabledChange(() => refresh());

onBeforeUnmount(() => {
  d1.dispose();
  d2.dispose();
});

function toggleReadonly() {
  playground.config.readonly = !playground.config.readonly;
}
</script>

<template>
  <div class="tools">
    <button type="button" @click="tools.zoomin()">ZoomIn</button>
    <button type="button" @click="tools.zoomout()">ZoomOut</button>
    <button type="button" @click="tools.fitView()">Fitview</button>
    <button type="button" @click="tools.changeLayout()">ChangeLayout</button>
    <button type="button" :disabled="!canUndo" @click="history.undo()">Undo</button>
    <button type="button" :disabled="!canRedo" @click="history.redo()">Redo</button>
    <button type="button" @click="toggleReadonly">
      {{ playground.config.readonly ? 'Unlock' : 'Lock' }}
    </button>
    <span>{{ Math.floor(tools.zoom * 100) }}%</span>
  </div>
</template>

<style scoped>
.tools {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 10;
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
