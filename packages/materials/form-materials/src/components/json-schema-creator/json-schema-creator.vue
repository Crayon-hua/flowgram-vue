<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref } from 'vue';
import type { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { FgButton } from '@/ui';
import JsonInputModal from './json-input-modal.vue';
import type { JsonSchemaCreatorProps } from './types';

const props = defineProps<JsonSchemaCreatorProps>();
const visible = ref(false);

const handleCreate = (schema: IJsonSchema) => {
  props.onSchemaCreate?.(schema);
  visible.value = false;
};
</script>

<template>
  <FgButton @click="visible = true">{{ I18n.t('JSON to JSONSchema') }}</FgButton>
  <JsonInputModal :visible="visible" :on-close="() => (visible = false)" :on-confirm="handleCreate" />
</template>
