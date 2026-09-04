<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, type CSSProperties } from 'vue';

const props = defineProps<{
  modelValue?: string | number;
  value?: string | number;
  disabled?: boolean;
  placeholder?: string;
  style?: CSSProperties;
  type?: string;
  error?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  blur: [event: FocusEvent];
  focus: [event: FocusEvent];
}>();

const innerValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : props.value
);

const onInput = (event: Event) => {
  const next = (event.target as HTMLInputElement).value;
  emit('update:modelValue', next);
  emit('change', next);
};
</script>

<template>
  <input
    class="fg-input"
    :class="{ error }"
    :type="type || 'text'"
    :value="innerValue"
    :disabled="disabled"
    :placeholder="placeholder"
    :style="style"
    @input="onInput"
    @blur="emit('blur', $event)"
    @focus="emit('focus', $event)"
  />
</template>
