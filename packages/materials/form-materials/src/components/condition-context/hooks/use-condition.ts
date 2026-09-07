/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, ref, unref, watch } from 'vue';

import { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { useTypeManager } from '@/plugins';

import { IConditionRule, ConditionOpConfigs } from '../types';
import { useConditionContext } from '../context';

interface HooksParams {
  leftSchema?: IJsonSchema;
  operator?: string;
  onClearOp?: () => void;
  onClearRight?: () => void;
  ruleConfig?: {
    ops?: ConditionOpConfigs;
    rules?: Record<string, IConditionRule>;
  };
}

export function useCondition({
  leftSchema,
  operator,
  onClearOp,
  onClearRight,
  ruleConfig,
}: HooksParams) {
  const typeManager = useTypeManager();
  const conditionCtx = useConditionContext();
  const contextRules = computed(() => unref(conditionCtx)?.rules);
  const contextOps = computed(() => unref(conditionCtx)?.ops);

  const userRules = computed(() => ruleConfig?.rules || contextRules.value || {});
  const allOps = computed(() => ruleConfig?.ops || contextOps.value || {});

  const config = computed(() =>
    leftSchema ? typeManager.getTypeBySchema(leftSchema) : undefined
  );

  const rule = computed(() => {
    const current = config.value;
    if (!current) {
      return undefined;
    }
    if (userRules.value[current.type]) {
      return userRules.value[current.type];
    }
    if (typeof current.conditionRule === 'function') {
      return current.conditionRule(leftSchema);
    }
    return current.conditionRule;
  });

  const opOptionList = computed(() =>
    Object.keys(rule.value || {})
      .filter((_op) => allOps.value[_op])
      .map((_op) => ({
        ...(allOps.value?.[_op] || {}),
        value: _op,
        label: I18n.t(allOps.value?.[_op]?.label || _op),
      }))
  );

  watch(
    () => [operator, opOptionList.value],
    () => {
      if (!operator || !rule.value) {
        return;
      }
      if (!opOptionList.value.find((item) => item.value === operator)) {
        onClearOp?.();
      }
    }
  );

  const targetSchema = computed(() => {
    const targetType: string | IJsonSchema | null = rule.value?.[operator || ''] || null;

    if (!targetType) {
      return undefined;
    }

    if (typeof targetType === 'string') {
      return { type: targetType, extra: { weak: true } };
    }

    return targetType;
  });

  const prevTargetSchemaRef = ref<IJsonSchema | undefined>(undefined);

  watch(
    () => targetSchema.value,
    (next) => {
      if (!prevTargetSchemaRef.value) {
        prevTargetSchemaRef.value = next;
        return;
      }
      if (prevTargetSchemaRef.value?.type !== next?.type) {
        onClearRight?.();
      }
      prevTargetSchemaRef.value = next;
    }
  );

  const opConfig = computed(() => allOps.value[operator || '']);

  return {
    rule,
    opConfig,
    opOptionList,
    targetSchema,
  };
}
