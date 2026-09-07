<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
export default { name: 'InputValueRow' };
</script>

<script setup lang="ts">
import { computed, defineComponent, h, ref } from 'vue';
import { I18n } from '@flowgram-vue/i18n';

import { IFlowConstantValue } from '@/shared';
import { ConstantInputStrategy } from '@/components/constant-input';
import { InjectDynamicValueInput } from '@/components/dynamic-value-input';
import { BlurInput } from '@/components/blur-input';
import { FgIconButton, FgInput, IconAddChildren, IconChevronDown, IconChevronRight, IconDelete } from '@/ui';

import type { PropsType } from './types';
import { useChildList } from './hooks/use-child-list';
import './styles.css';

const AddObjectChildStrategy: ConstantInputStrategy = {
  hit: (schema) => schema.type === 'object',
  Renderer: defineComponent({
    name: 'AddObjectChildStrategy',
    setup() {
      return () =>
        h(FgInput, {
          disabled: true,
          style: { pointerEvents: 'none' },
          value: I18n.t('Configure via child fields'),
        });
    },
  }),
};

const props = defineProps<
  {
    keyName?: string;
    value?: any;
    onUpdateKey: (key: string) => void;
    onUpdateValue: (value: any) => void;
    onRemove?: () => void;
    $isLast?: boolean;
    $level?: number;
  } & Pick<PropsType, 'constantProps' | 'hasError' | 'readonly'>
>();

const collapse = ref(false);
const { canAddField, hasChildren, list, add, updateKey, updateValue, remove } = useChildList(
  props.value,
  props.onUpdateValue
);

const strategies = computed(() => [
  ...(hasChildren.value ? [AddObjectChildStrategy] : []),
  ...(props.constantProps?.strategies || []),
]);

const flowDisplayValue = computed(() =>
  hasChildren.value
    ? ({
        type: 'constant',
        schema: { type: 'object' },
      } as IFlowConstantValue)
    : props.value
);
</script>

<template>
  <div
    :class="`gedit-m-inputs-values-tree-tree-item-left ${($level || 0) > 0 ? 'show-line' : ''} ${
      $isLast ? 'is-last' : ''
    } ${hasChildren ? 'show-collapse' : ''}`"
  >
    <div
      v-if="hasChildren"
      class="gedit-m-inputs-values-tree-collapse-trigger"
      @click="collapse = !collapse"
    >
      <IconChevronDown v-if="collapse" />
      <IconChevronRight v-else />
    </div>
  </div>
  <div class="gedit-m-inputs-values-tree-tree-item-right">
    <div class="gedit-m-inputs-values-tree-tree-item-main">
      <div class="gedit-m-inputs-values-tree-row">
        <BlurInput
          :style="{ width: '100px', minWidth: '100px', maxWidth: '100px' }"
          :disabled="readonly"
          :value="keyName"
          :placeholder="I18n.t('Input Key')"
          @change="(v) => onUpdateKey?.(v)"
        />
        <InjectDynamicValueInput
          :style="{ flexGrow: 1 }"
          :readonly="readonly"
          :value="flowDisplayValue"
          :has-error="hasError"
          :constant-props="{ ...constantProps, strategies }"
          :on-change="(v) => onUpdateValue(v)"
        />
        <div class="gedit-m-inputs-values-tree-actions">
          <FgIconButton
            v-if="canAddField"
            :disabled="readonly"
            :icon="IconAddChildren()"
            @click="
              () => {
                add({ type: 'constant', content: '', schema: { type: 'string' } });
                collapse = true;
              }
            "
          />
          <FgIconButton :disabled="readonly" :icon="IconDelete()" @click="onRemove?.()" />
        </div>
      </div>
    </div>
    <div v-if="hasChildren" :class="`gedit-m-inputs-values-tree-collapsible ${collapse ? 'collapse' : ''}`">
      <div class="gedit-m-inputs-values-tree-tree-items shrink">
        <InputValueRow
          v-for="(_item, index) in list"
          :key="_item.id"
          :readonly="readonly"
          :has-error="hasError"
          :constant-props="constantProps"
          :key-name="_item.key"
          :value="_item.value"
          :$level="($level || 0) + 1"
          :$is-last="index === list.length - 1"
          :on-update-value="(_v) => updateValue(_item.id, _v)"
          :on-update-key="(k) => updateKey(_item.id, k)"
          :on-remove="() => remove(_item.id)"
        />
      </div>
    </div>
  </div>
</template>
