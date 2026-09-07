<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, h, unref, type CSSProperties } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { useTypeManager } from '@/plugins';
import { InjectDynamicValueInput } from '@/components/dynamic-value-input';
import {
  useCondition,
  type ConditionOpConfigs,
  type IConditionRule,
} from '@/components/condition-context';
import { FgButton, FgInput, FgSelect, IconChevronDown } from '@/ui';

import type { DBConditionOptionType, DBConditionRowValueType } from './types';
import './styles.css';

const props = defineProps<{
  value?: DBConditionRowValueType;
  onChange: (value?: DBConditionRowValueType) => void;
  style?: CSSProperties;
  options?: DBConditionOptionType[];
  readonly?: boolean;
  ruleConfig?: {
    ops?: ConditionOpConfigs;
    rules?: Record<string, IConditionRule>;
  };
}>();

const typeManager = useTypeManager();
const left = computed(() => props.value?.left);
const operator = computed(() => props.value?.operator);
const right = computed(() => props.value?.right);
const leftSchema = computed(() => props.options?.find((item) => item.value === left.value)?.schema);

const condition = useCondition({
  get leftSchema() {
    return leftSchema.value;
  },
  get operator() {
    return operator.value;
  },
  ruleConfig: props.ruleConfig,
  onClearOp() {
    props.onChange({ ...props.value, operator: undefined });
  },
  onClearRight() {
    props.onChange({ ...props.value, right: undefined });
  },
});

const optionList = computed(
  () =>
    props.options?.map((item) => ({
      label: h('div', { class: 'gedit-m-db-condition-row-option-label' }, [
        typeManager.getDisplayIcon(item.schema),
        item.label,
      ]),
      value: item.value,
    })) || []
);
</script>

<template>
  <div class="gedit-m-db-condition-row-container" :style="style">
    <div class="gedit-m-db-condition-row-operator">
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
    <div class="gedit-m-db-condition-row-values">
      <div class="gedit-m-db-condition-row-left">
        <FgSelect
          class="gedit-m-db-condition-row-select"
          :disabled="readonly"
          :value="left"
          :options="optionList"
          @change="(v) => onChange({ ...value, left: String(v) })"
        />
      </div>
      <div class="gedit-m-db-condition-row-right">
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
