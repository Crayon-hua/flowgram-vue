<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { ConstantInput } from '@/components/constant-input';

defineProps<{
  value?: unknown;
  schema?: IJsonSchema;
  placeholder?: string;
  onChange: (value: unknown) => void;
}>();
</script>

<template>
  <div class="gedit-m-json-schema-editor-constant-input-wrapper">
    <ConstantInput
      :value="value"
      :schema="schema || { type: 'string' }"
      :placeholder="placeholder ?? I18n.t('Default value if parameter is not provided')"
      enable-multi-line-str
      :on-change="onChange"
    />
  </div>
</template>
