<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, unref, type CSSProperties } from 'vue';
import { JsonSchemaUtils } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';
import { useScopeAvailable } from '@flowgram-vue/variable-core';

import { InjectVariableSelector } from '@/components/variable-selector';
import { InjectDynamicValueInput } from '@/components/dynamic-value-input';
import {
  type IConditionRule,
  type ConditionOpConfigs,
  useCondition,
} from '@/components/condition-context';
import { FgButton, FgInput, FgSelect, IconChevronDown } from '@/ui';

import type { ConditionRowValueType } from './types';
import './styles.css';

const props = defineProps<{
  value?: ConditionRowValueType;
  onChange: (value?: ConditionRowValueType) => void;
  style?: CSSProperties;
  readonly?: boolean;
  ruleConfig?: {
    ops?: ConditionOpConfigs;
    rules?: Record<string, IConditionRule>;
  };
}>();

const available = useScopeAvailable();
const left = computed(() => props.value?.left);
const operator = computed(() => props.value?.operator);
const right = computed(() => props.value?.right);

const variable = computed(() => {
  if (!left.value) {
    return undefined;
  }
  return available.value.getByKeyPath(left.value.content);
});

const leftSchema = computed(() => {
  if (!variable.value) {
    return undefined;
  }
  return JsonSchemaUtils.astToSchema(variable.value.type, { drilldown: false });
});

const condition = useCondition({
  get leftSchema() {
    return leftSchema.value;
  },
  get operator() {
    return operator.value;
  },
  ruleConfig: props.ruleConfig,
  onClearOp() {
    props.onChange({
      ...props.value,
      operator: undefined,
    });
  },
  onClearRight() {
    props.onChange({
      ...props.value,
      right: undefined,
    });
  },
});
</script>

<template>
  <div class="gedit-m-condition-row-container" :style="style">
    <div class="gedit-m-condition-row-operator">
      <FgSelect
        :disabled="readonly"
        :value="operator"
        :options="unref(condition.opOptionList)"
        @change="(v) => onChange({ ...value, operator: String(v) })"
      >
        <template #trigger>
          <FgButton :disabled="!unref(condition.rule)">
            {{ unref(condition.opConfig)?.abbreviation || '' }}
            <IconChevronDown v-if="!unref(condition.opConfig)?.abbreviation" />
          </FgButton>
        </template>
      </FgSelect>
    </div>
    <div class="gedit-m-condition-row-values">
      <div class="gedit-m-condition-row-left">
        <InjectVariableSelector
          :readonly="readonly"
          :style="{ width: '100%' }"
          :value="left?.content"
          :on-change="
            (v: string[] | undefined) =>
              onChange({
                ...value,
                left: { type: 'ref', content: v },
              })
          "
        />
      </div>
      <div class="gedit-m-condition-row-right">
        <InjectDynamicValueInput
          v-if="unref(condition.targetSchema)"
          :readonly="readonly || !unref(condition.rule)"
          :value="right"
          :schema="unref(condition.targetSchema)"
          :on-change="(v) => onChange({ ...value, right: v })"
        />
        <FgInput
          v-else
          disabled
          :style="{ pointerEvents: 'none' }"
          :value="unref(condition.opConfig)?.rightDisplay || I18n.t('Empty')"
        />
      </div>
    </div>
  </div>
</template>
