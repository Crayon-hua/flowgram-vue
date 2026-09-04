<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { IInputsValues } from '@/shared/flow-value';

defineProps<{
  inputsValues?: IInputsValues;
}>();
</script>

<template>
  <div class="gedit-m-editor-inputs-tree" />
</template>
