<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref, watch, type CSSProperties } from 'vue';

import { FgInput } from '@/ui';

const props = defineProps<{
  value?: string;
  disabled?: boolean;
  placeholder?: string;
  style?: CSSProperties;
}>();

const emit = defineEmits<{
  change: [value: string];
  blur: [event: FocusEvent];
}>();

const local = ref(String(props.value ?? ''));

watch(
  () => props.value,
  (next) => {
    local.value = String(next ?? '');
  }
);
</script>

<template>
  <FgInput
    :value="local"
    :disabled="disabled"
    :placeholder="placeholder"
    :style="style"
    @change="local = $event"
    @blur="
      (event) => {
        emit('change', local);
        emit('blur', event);
      }
    "
  />
</template>
