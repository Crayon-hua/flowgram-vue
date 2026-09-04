<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { CSSProperties } from 'vue';
import { IFlowTemplateValue } from '@/shared';

defineProps<{
  value?: IFlowTemplateValue;
  onChange?: (value?: IFlowTemplateValue) => void;
  readonly?: boolean;
  hasError?: boolean;
  placeholder?: string;
  activeLinePlaceholder?: string;
  disableMarkdownHighlight?: boolean;
  style?: CSSProperties;
  options?: Record<string, unknown>;
}>();
</script>

<template>
  <div class="gedit-m-prompt-editor-container" :class="{ 'has-error': hasError }" :style="style">
    <textarea
      class="fg-textarea"
      :value="value?.content"
      :disabled="readonly"
      :placeholder="placeholder || activeLinePlaceholder"
      :style="{ minHeight: '80px', fontFamily: 'monospace' }"
      @input="
        onChange?.({
          type: 'template',
          content: ($event.target as HTMLTextAreaElement).value,
        })
      "
    />
    <slot />
  </div>
</template>
