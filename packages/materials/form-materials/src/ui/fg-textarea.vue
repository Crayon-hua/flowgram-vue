<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed } from 'vue';

const props = defineProps<{
  modelValue?: string | number;
  value?: string | number;
  disabled?: boolean;
  placeholder?: string;
  rows?: number;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
}>();

const innerValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : props.value
);

const onInput = (event: Event) => {
  const next = (event.target as HTMLTextAreaElement).value;
  emit('update:modelValue', next);
  emit('change', next);
};
</script>

<template>
  <textarea
    class="fg-textarea"
    :value="innerValue"
    :disabled="disabled"
    :placeholder="placeholder"
    :rows="rows || 2"
    @input="onInput"
  />
</template>
