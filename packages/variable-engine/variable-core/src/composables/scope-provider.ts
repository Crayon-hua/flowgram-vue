/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import {
  computed,
  defineComponent,
  inject,
  provide,
  unref,
  type ComputedRef,
  type InjectionKey,
  type PropType,
} from 'vue';

import { Scope } from '../scope';

interface ScopeContextProps {
  scope: Scope;
}

export const ScopeKey: InjectionKey<Scope | ComputedRef<Scope>> = Symbol('Scope');

/**
 * ScopeProvider provides the scope to its children via provide/inject.
 */
export const ScopeProvider = defineComponent({
  name: 'ScopeProvider',
  props: {
    /**
     * scope used in the context
     */
    scope: {
      type: Object as PropType<Scope>,
    },
    /**
     * @deprecated use scope prop instead, this is kept for backward compatibility
     */
    value: {
      type: Object as PropType<ScopeContextProps>,
    },
  },
  setup(props, { slots }) {
    const scopeToUse = computed(() => props.scope || props.value?.scope);

    if (!scopeToUse.value) {
      throw new Error('[ScopeProvider] scope is required');
    }

    provide(ScopeKey, scopeToUse as ComputedRef<Scope>);

    return () => slots.default?.();
  },
});

/**
 * useCurrentScope returns the scope provided by ScopeProvider.
 */
export const useCurrentScope = <Strict extends boolean = false>(params?: {
  /**
   * whether to throw error when no scope in ScopeProvider is found
   */
  strict: Strict;
}): Strict extends true ? Scope : Scope | undefined => {
  const { strict = false } = params || {};

  const context = inject(ScopeKey, undefined);

  if (!context) {
    if (strict) {
      throw new Error('useCurrentScope must be used within a <ScopeProvider scope={scope}>');
    }
    console.warn('useCurrentScope should be used within a <ScopeProvider scope={scope}>');
  }

  return unref(context) as Strict extends true ? Scope : Scope | undefined;
};
