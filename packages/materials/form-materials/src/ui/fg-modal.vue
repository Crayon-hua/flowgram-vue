<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { I18n } from '@flowgram-vue/i18n';

defineProps<{
  visible?: boolean;
  title?: string;
  okText?: string;
  cancelText?: string;
}>();

const emit = defineEmits<{
  close: [];
  confirm: [];
}>();
</script>

<template>
  <div v-if="visible" class="fg-modal-mask" @click.self="emit('close')">
    <div class="fg-modal">
      <div class="fg-modal-title">{{ title }}</div>
      <slot />
      <div class="fg-modal-actions">
        <button type="button" class="fg-btn" @click="emit('close')">
          {{ cancelText || I18n.t('Cancel') }}
        </button>
        <button type="button" class="fg-btn" @click="emit('confirm')">
          {{ okText || I18n.t('Generate') }}
        </button>
      </div>
    </div>
  </div>
</template>
