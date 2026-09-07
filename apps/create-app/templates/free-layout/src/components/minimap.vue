<script setup lang="ts">
import { MinimapRender } from '@flowgram-vue/minimap-plugin';
</script>

<template>
  <div class="minimap-wrap">
    <MinimapRender
      :container-styles="{
        pointerEvents: 'auto',
        position: 'relative',
        top: 'unset',
        right: 'unset',
        bottom: 'unset',
        left: 'unset',
      }"
      :inactive-style="{
        opacity: 1,
        scale: 1,
        translateX: 0,
        translateY: 0,
      }"
    />
  </div>
</template>

<style scoped>
.minimap-wrap {
  position: absolute;
  left: 226px;
  bottom: 51px;
  z-index: 100;
  width: 198px;
}
</style>
