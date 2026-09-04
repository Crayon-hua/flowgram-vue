<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { VNode } from 'vue';

import { IconClose } from './icons';

defineProps<{
  closable?: boolean;
  color?: 'amber' | 'white' | 'default';
  prefixIcon?: VNode | string;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>

<template>
  <span class="fg-tag" :class="color || 'default'">
    <img
      v-if="typeof prefixIcon === 'string'"
      :src="prefixIcon"
      width="12"
      height="12"
      alt=""
    />
    <component :is="prefixIcon" v-else-if="prefixIcon" />
    <slot />
    <button v-if="closable" type="button" class="fg-tag-close" @click.stop="emit('close')">
      <IconClose />
    </button>
  </span>
</template>
