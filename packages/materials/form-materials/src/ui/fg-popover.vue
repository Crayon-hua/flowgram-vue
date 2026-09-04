<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref } from 'vue';

const hover = ref(false);
</script>

<template>
  <div class="fg-popover" @mouseenter="hover = true" @mouseleave="hover = false">
    <slot />
    <div v-if="hover" class="fg-popover-content">
      <slot name="content" />
    </div>
  </div>
</template>
