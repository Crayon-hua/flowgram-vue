/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, inject, provide, type InjectionKey, type PropType } from 'vue';

import { IConditionRule, ConditionOpConfigs } from './types';
import { defaultConditionOpConfigs } from './op';

interface ContextType {
  rules?: Record<string, IConditionRule>;
  ops?: ConditionOpConfigs;
}

const ConditionContextKey: InjectionKey<ContextType> = Symbol('ConditionContext');

export const ConditionProvider = defineComponent({
  name: 'ConditionProvider',
  props: {
    rules: { type: Object as PropType<Record<string, IConditionRule>>, default: undefined },
    ops: { type: Object as PropType<ConditionOpConfigs>, default: undefined },
  },
  setup(props, { slots }) {
    provide(
      ConditionContextKey,
      computed(() => ({
        rules: props.rules,
        ops: props.ops,
      })).value
    );
    const ctx = computed(() => ({
      rules: props.rules,
      ops: props.ops,
    }));
    provide(ConditionContextKey, ctx as unknown as ContextType);
    return () => slots.default?.();
  },
});

export const useConditionContext = (): ContextType =>
  inject(ConditionContextKey, {
    rules: {},
    ops: defaultConditionOpConfigs,
  });
