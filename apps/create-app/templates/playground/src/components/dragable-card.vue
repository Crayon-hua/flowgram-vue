<script setup lang="ts">
import { usePlayground, usePlaygroundDrag } from '@flowgram-vue/playground-vue';
import { ref } from 'vue';

const pos = ref({ x: 100, y: 50 });
const dragger = usePlaygroundDrag();
const playground = usePlayground();

function handleMouseDown(e: MouseEvent) {
  const startPos = { x: pos.value.x, y: pos.value.y };
  dragger.start(e, {
    onDragStart() {
      playground.config.grabDisable = true;
    },
    onDrag(dragEvent) {
      pos.value = {
        x: startPos.x + (dragEvent.endPos.x - dragEvent.startPos.x) / dragEvent.scale,
        y: startPos.y + (dragEvent.endPos.y - dragEvent.startPos.y) / dragEvent.scale,
      };
    },
    onDragEnd() {
      playground.config.grabDisable = false;
    },
  });
}
</script>

<template>
  <div
    class="drag-card"
    :style="{ left: `${pos.x}px`, top: `${pos.y}px` }"
    @mousedown="handleMouseDown"
  >
    Draggable Card
  </div>
</template>

<style scoped>
.drag-card {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  height: 100px;
  color: #fff;
  background: #0089ff;
  cursor: move;
}
</style>
