<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, onBeforeUnmount, onMounted, type CSSProperties } from 'vue';
import { IJsonSchema, JsonSchemaUtils } from '@flowgram-vue/json-schema';
import { useCurrentScope } from '@flowgram-vue/variable-core';
import { useRefresh } from '@flowgram-vue/utils';

import { DisplaySchemaTag } from '@/components/display-schema-tag';

import './styles.css';

const props = defineProps<{
  value?: IJsonSchema;
  showIconInTree?: boolean;
  displayFromScope?: boolean;
  style?: CSSProperties;
}>();

const scope = useCurrentScope();
const refresh = useRefresh();

onMounted(() => {
  if (!props.displayFromScope || !scope) {
    return;
  }
  const disposable = scope.output.onListOrAnyVarChange(() => {
    refresh();
  });
  onBeforeUnmount(() => disposable.dispose());
});

const properties = computed<IJsonSchema['properties']>(() =>
  props.displayFromScope
    ? (scope?.output.variables || []).reduce((acm, curr) => {
        acm = {
          ...acm,
          ...(JsonSchemaUtils.astToSchema(curr.type)?.properties || {}),
        };
        return acm;
      }, {} as IJsonSchema['properties'])
    : props.value?.properties || {}
);

const childEntries = computed(() => Object.entries(properties.value || {}));
</script>

<template>
  <div class="gedit-m-display-outputs-wrapper" :style="style">
    <DisplaySchemaTag
      v-for="[key, schema] in childEntries"
      :key="key"
      :title="key"
      :value="schema"
      :show-icon-in-tree="showIconInTree"
      :warning="!schema"
    />
  </div>
</template>
