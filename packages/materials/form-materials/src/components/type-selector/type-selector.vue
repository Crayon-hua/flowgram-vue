<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h, type PropType, type CSSProperties } from 'vue';
import { IJsonSchema, useTypeManager, JsonSchemaTypeManager } from '@flowgram-vue/json-schema';

import { FgCascader, FgIconButton, type FgCascaderOption } from '@/ui';

import { getTypeSelectValue, parseTypeSelectValue } from './types';

const TypeSelectorImpl = defineComponent({
  name: 'TypeSelector',
  props: {
    value: { type: Object as PropType<Partial<IJsonSchema>> },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    style: { type: Object as PropType<CSSProperties> },
    onChange: { type: Function as PropType<(value?: Partial<IJsonSchema>) => void> },
  },
  setup(props) {
    const selectValue = computed(() => getTypeSelectValue(props.value));
    const typeManager = useTypeManager() as JsonSchemaTypeManager;
    const icon = computed(() => typeManager.getDisplayIcon(props.value || {}));
    const isDisabled = computed(() => props.readonly || props.disabled);

    const options = computed<FgCascaderOption[]>(() =>
      typeManager.getTypeRegistriesWithParentType().map((_type) => {
        const isArray = _type.type === 'array';
        return {
          label: h('div', { style: { display: 'flex', alignItems: 'center', gap: '5px' } }, [
            _type.icon,
            typeManager.getTypeBySchema(_type)?.label || _type.type,
          ]),
          value: _type.type,
          children: isArray
            ? typeManager.getTypeRegistriesWithParentType('array').map((childType) => ({
                label: h('div', { style: { display: 'flex', alignItems: 'center', gap: '5px' } }, [
                  typeManager.getDisplayIcon({
                    type: 'array',
                    items: { type: childType.type },
                  }),
                  typeManager.getTypeBySchema(childType)?.label || childType.type,
                ]),
                value: childType.type,
              }))
            : [],
        };
      })
    );

    return () =>
      h(FgCascader, {
        disabled: isDisabled.value,
        options: options.value,
        value: selectValue.value,
        triggerRender: () =>
          h(FgIconButton, {
            disabled: isDisabled.value,
            style: {
              ...(isDisabled.value ? { pointerEvents: 'none' } : {}),
              ...(props.style || {}),
            },
            icon: icon.value,
          }),
        onChange: (value: string[]) => {
          props.onChange?.(parseTypeSelectValue(value));
        },
      });
  },
});

(TypeSelectorImpl as typeof TypeSelectorImpl & { renderKey: string }).renderKey =
  'type-selector-render-key';

export default TypeSelectorImpl;
</script>
