<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { VNode } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { useTypeManager } from '@/plugins';
import { FgPopover, FgTag } from '@/ui';
import { DisplaySchemaTree } from '@/components/display-schema-tree';

import './styles.css';

defineProps<{
  title?: VNode | string;
  value?: IJsonSchema;
  showIconInTree?: boolean;
  warning?: boolean;
}>();

const typeManager = useTypeManager();
</script>

<template>
  <FgPopover>
    <FgTag :color="warning ? 'amber' : 'white'" class="gedit-m-display-schema-tag-tag">
      <component
        :is="typeManager?.getDisplayIcon(value || {}) || typeManager.getDisplayIcon({ type: 'unknown' })"
        class="tag-icon"
      />
      <span v-if="title" class="gedit-m-display-schema-tag-title">{{ title }}</span>
    </FgTag>
    <template #content>
      <div class="gedit-m-display-schema-tag-popover-content">
        <DisplaySchemaTree :value="value || {}" :type-manager="typeManager" :show-icon="showIconInTree" />
      </div>
    </template>
  </FgPopover>
</template>
