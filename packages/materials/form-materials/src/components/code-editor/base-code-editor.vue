<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties } from 'vue';

defineProps<{
  value?: string;
  onChange?: (value: string) => void;
  languageId?: 'python' | 'typescript' | 'shell' | 'json' | 'sql';
  theme?: 'dark' | 'light';
  placeholder?: string;
  activeLinePlaceholder?: string;
  readonly?: boolean;
  options?: Record<string, unknown>;
  mini?: boolean;
  style?: CSSProperties;
}>();
</script>

<template>
  <div class="gedit-m-code-editor-container" :class="{ mini }">
    <textarea
      class="fg-textarea"
      :value="value"
      :disabled="readonly"
      :placeholder="placeholder || activeLinePlaceholder"
      :style="{ minHeight: mini ? '24px' : '120px', fontFamily: 'monospace', ...style }"
      @input="onChange?.(($event.target as HTMLTextAreaElement).value)"
    />
    <slot />
  </div>
</template>
