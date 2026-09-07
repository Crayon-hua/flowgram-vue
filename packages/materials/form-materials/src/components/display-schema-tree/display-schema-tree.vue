<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  type IJsonSchema,
  type JsonSchemaTypeManager,
  useTypeManager,
} from '@flowgram-vue/json-schema';

import './styles.css';

const props = withDefaults(
  defineProps<{
    value?: IJsonSchema;
    parentKey?: string;
    depth?: number;
    drilldown?: boolean;
    showIcon?: boolean;
    typeManager?: JsonSchemaTypeManager;
  }>(),
  { value: () => ({}), drilldown: true, depth: 0, showIcon: true, parentKey: '' }
);

const injectedTypeManager = useTypeManager() as JsonSchemaTypeManager;
const typeManager = props.typeManager || injectedTypeManager;
const config = typeManager.getTypeBySchema(props.value);
const title = typeManager.getComplexText(props.value);
const icon = typeManager?.getDisplayIcon(props.value);
const properties: IJsonSchema['properties'] =
  props.drilldown && config ? config.getTypeSchemaProperties(props.value) : {};
const childEntries = Object.entries(properties || {});
</script>

<template>
  <div :class="`gedit-m-display-schema-tree-item depth-${depth}`">
    <div class="gedit-m-display-schema-tree-row">
      <div v-if="depth !== 0" class="gedit-m-display-schema-tree-horizontal-line" />
      <component v-if="showIcon && icon" :is="icon" class="tree-icon" />
      <div class="gedit-m-display-schema-tree-title">
        <template v-if="parentKey">{{ parentKey }} ({{ title }})</template>
        <template v-else>{{ title }}</template>
      </div>
    </div>
    <div v-if="childEntries.length" class="gedit-m-display-schema-tree-level">
      <DisplaySchemaTree
        v-for="[key, child] in childEntries"
        :key="key"
        v-bind="{ ...$props, parentKey: key, value: child, depth: depth + 1 }"
      />
    </div>
  </div>
</template>
