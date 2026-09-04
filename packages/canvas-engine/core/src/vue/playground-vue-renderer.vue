<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { onMounted, ref, type CSSProperties } from 'vue';

import { usePlayground } from '../composables/use-playground';
import { useService } from '../composables/use-service';
import { PlaygroundConfig } from '../playground-config';

defineOptions({ name: 'PlaygroundVueRenderer' });

const props = defineProps<{
  className?: string;
  style?: CSSProperties;
}>();

const playground = usePlayground();
const playgroundConfig = useService<PlaygroundConfig>(PlaygroundConfig);
const containerRef = ref<HTMLElement>();

onMounted(() => {
  if (!containerRef.value) {
    return;
  }
  playground.setParent(containerRef.value);
  playground.ready();
  if (playgroundConfig.autoFocus) {
    playground.node.focus();
  }
});
</script>

<template>
  <div
    ref="containerRef"
    :class="['gedit-playground-container', props.className]"
    :style="props.style"
  />
  <Teleport v-if="$slots.default" :to="playground.node">
    <slot />
  </Teleport>
</template>
