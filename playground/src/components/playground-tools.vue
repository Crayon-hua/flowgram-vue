<script setup lang="ts">
import { usePlaygroundTools } from '@flowgram-vue/playground-vue';

withDefaults(
  defineProps<{
    minZoom?: number;
    maxZoom?: number;
  }>(),
  {}
);

const tools = usePlaygroundTools();
</script>

<template>
  <div class="tools">
    <button type="button" @click="tools.toggleIneractiveType()">
      {{ tools.interactiveType }} Mode
    </button>
    <button type="button" @click="tools.zoomout()">Zoom Out</button>
    <button type="button" @click="tools.zoomin()">Zoom In</button>
    <span>{{ Math.floor(tools.zoom * 100) }}%</span>
  </div>
</template>

<style scoped>
.tools {
  position: absolute;
  right: 40px;
  bottom: 40px;
  z-index: 100;
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 13px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fff;
  user-select: none;
}

button {
  cursor: pointer;
}
</style>
