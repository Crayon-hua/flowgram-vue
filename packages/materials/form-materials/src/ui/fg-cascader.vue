<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, onMounted, ref, type VNode } from 'vue';

import type { FgCascaderOption } from './types';

const props = withDefaults(
  defineProps<{
    options?: FgCascaderOption[];
    value?: string[];
    disabled?: boolean;
    triggerRender?: () => VNode;
  }>(),
  { options: () => [] }
);

const emit = defineEmits<{
  change: [value: string[]];
}>();

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);
const path = ref<string[]>(props.value || []);

const level0 = computed(() => props.options);
const level1 = computed(() => {
  const current = props.options.find((item) => item.value === path.value[0]);
  return current?.children || [];
});

const onDocClick = (event: MouseEvent) => {
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    open.value = false;
  }
};

onMounted(() => document.addEventListener('mousedown', onDocClick));
onBeforeUnmount(() => document.removeEventListener('mousedown', onDocClick));

const pick = (level: number, value: string) => {
  const next = [...path.value];
  next[level] = value;
  next.splice(level + 1);
  path.value = next;
  const option = (level === 0 ? level0.value : level1.value).find((item) => item.value === value);
  if (!option?.children?.length) {
    emit('change', next);
    open.value = false;
  }
};
</script>

<template>
  <div ref="rootRef" class="fg-select-wrap">
    <div @click="!disabled && (open = !open)">
      <component :is="triggerRender" v-if="triggerRender" />
      <button v-else type="button" class="fg-select" :disabled="disabled">
        {{ (value || []).join(' / ') }}
      </button>
    </div>
    <div v-if="open" class="fg-cascader-dropdown" style="display: flex; min-width: 240px">
      <div style="flex: 1">
        <button
          v-for="option in level0"
          :key="option.value"
          type="button"
          class="fg-cascader-option"
          @click="pick(0, option.value)"
        >
          <component :is="option.label" v-if="typeof option.label !== 'string'" />
          <span v-else>{{ option.label }}</span>
        </button>
      </div>
      <div v-if="level1.length" style="flex: 1; border-left: 1px solid #e5e6eb">
        <button
          v-for="option in level1"
          :key="option.value"
          type="button"
          class="fg-cascader-option"
          @click="pick(1, option.value)"
        >
          <component :is="option.label" v-if="typeof option.label !== 'string'" />
          <span v-else>{{ option.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
