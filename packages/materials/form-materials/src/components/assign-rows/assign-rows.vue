<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FieldArray } from '@flowgram-vue/form';

import { AssignRow, type AssignValueType } from '@/components/assign-row';
import { FgButton, IconPlus } from '@/ui';

defineProps<{
  name: string;
  readonly?: boolean;
  defaultValue?: AssignValueType[];
}>();
</script>

<template>
  <FieldArray :name="name" :default-value="defaultValue">
    <template #default="{ field }">
      <div style="display: flex; flex-direction: column; gap: 5px">
        <AssignRow
          v-for="(childField, index) in field.map((item: { key: string; value: AssignValueType; onChange: (v?: AssignValueType) => void }) => item)"
          :key="childField.key"
          :readonly="readonly"
          :value="childField.value"
          :on-change="(value?: AssignValueType) => childField.onChange(value)"
          :on-delete="() => field.remove(index)"
        />
        <div style="display: flex; gap: 5px">
          <FgButton borderless @click="field.append({ operator: 'assign' })">
            <IconPlus />
            Assign
          </FgButton>
          <FgButton borderless @click="field.append({ operator: 'declare' })">
            <IconPlus />
            Declaration
          </FgButton>
        </div>
      </div>
    </template>
  </FieldArray>
</template>
