<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

import type { FgSelectOption } from './types';

const props = withDefaults(
  defineProps<{
    modelValue?: string | number;
    value?: string | number;
    options?: FgSelectOption[];
    disabled?: boolean;
    placeholder?: string;
    compact?: boolean;
  }>(),
  { options: () => [] }
);

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [value: string | number];
}>();

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);
const innerValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : props.value
);

const selected = computed(() => props.options.find((item) => item.value === innerValue.value));

const onDocClick = (event: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    open.value = false;
  }
};

onMounted(() => document.addEventListener('mousedown', onDocClick));
onBeforeUnmount(() => document.removeEventListener('mousedown', onDocClick));

const select = (option: FgSelectOption) => {
  if (option.disabled) {
    return;
  }
  emit('update:modelValue', option.value);
  emit('change', option.value);
  open.value = false;
};
</script>

<template>
  <div ref="rootRef" class="fg-select-wrap">
    <button
      type="button"
      class="fg-select"
      :disabled="disabled"
      @click="!disabled && (open = !open)"
    >
      <slot name="trigger" :value="innerValue" :option="selected">
        {{ selected?.label || placeholder || '' }}
      </slot>
    </button>
    <div v-if="open" class="fg-cascader-dropdown">
      <button
        v-for="option in options"
        :key="String(option.value)"
        type="button"
        class="fg-select-option"
        :disabled="option.disabled"
        @click="select(option)"
      >
        <component :is="option.label" v-if="typeof option.label !== 'string'" />
        <span v-else>{{ option.label }}</span>
      </button>
    </div>
  </div>
</template>
