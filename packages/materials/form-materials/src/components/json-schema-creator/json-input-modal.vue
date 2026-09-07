<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { ref } from 'vue';
import type { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { FgModal } from '@/ui';
import { JsonCodeEditor } from '@/components/code-editor';
import { jsonToSchema } from './utils/json-to-schema';

const props = defineProps<{
  visible?: boolean;
  onClose: () => void;
  onConfirm: (schema: IJsonSchema) => void;
}>();

const jsonInput = ref('');
const error = ref('');

const handleConfirm = () => {
  try {
    const schema = jsonToSchema(jsonInput.value);
    props.onConfirm(schema);
    jsonInput.value = '';
    error.value = '';
  } catch (err) {
    error.value = (err as Error).message;
  }
};
</script>

<template>
  <FgModal
    :visible="visible"
    :title="I18n.t('JSON to JSONSchema')"
    :ok-text="I18n.t('Generate')"
    :cancel-text="I18n.t('Cancel')"
    @close="onClose"
    @confirm="handleConfirm"
  >
    <div style="margin-bottom: 8px">{{ I18n.t('Paste JSON data') }}：</div>
    <div style="min-height: 300px">
      <JsonCodeEditor :value="jsonInput" :on-change="(value) => (jsonInput = value || '')" />
    </div>
    <div v-if="error" style="margin-top: 8px; color: #f93920">{{ error }}</div>
  </FgModal>
</template>
