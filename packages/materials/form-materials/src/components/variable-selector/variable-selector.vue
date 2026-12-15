<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h, type PropType, type CSSProperties, type VNode } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { FgPopover, FgTag, FgTreeSelect, IconIssueStroked, type FgTreeNode } from '@/ui';

import { useVariableTree } from './use-variable-tree';
import { useVariableSelectorContext } from './context';

import './styles.css';

const VariableSelectorImpl = defineComponent({
  name: 'VariableSelector',
  props: {
    value: { type: Array as unknown as PropType<string[]> },
    config: { type: Object as PropType<{ placeholder?: string; notFoundContent?: string }> },
    includeSchema: { type: [Object, Array] as PropType<IJsonSchema | IJsonSchema[]> },
    excludeSchema: { type: [Object, Array] as PropType<IJsonSchema | IJsonSchema[]> },
    readonly: { type: Boolean, default: false },
    hasError: { type: Boolean, default: false },
    style: { type: Object as PropType<CSSProperties> },
    triggerRender: { type: Function as PropType<() => VNode> },
  },
  emits: ['change'],
  setup(props, { emit }) {
    const { skipVariable } = useVariableSelectorContext();
    const treeData = useVariableTree({
      get includeSchema() {
        return props.includeSchema;
      },
      get excludeSchema() {
        return props.excludeSchema;
      },
      skipVariable,
    });

    const treeValue = computed(() => {
      if (typeof props.value === 'string') {
        return props.value;
      }
      return props.value?.join('.');
    });

    const renderIcon = (icon?: VNode | string) => {
      if (!icon) {
        return undefined;
      }
      if (typeof icon === 'string') {
        return h('img', { style: { marginRight: '8px' }, width: 12, height: 12, src: icon });
      }
      return icon;
    };

    return () =>
      h(
        FgTreeSelect,
        {
          class: `gedit-m-variable-selector-tree-select ${props.hasError ? 'error' : ''}`,
          style: props.style,
          disabled: props.readonly,
          treeData: treeData.value,
          value: treeValue.value,
          error: props.hasError,
          placeholder: props.config?.placeholder ?? I18n.t('Select Variable'),
          triggerRender: props.triggerRender,
          onChange: (_path: string[] | undefined, node?: FgTreeNode) => {
            emit('change', node?.keyPath as string[] | undefined);
          },
        },
        {
          selected: ({ option }: { option?: FgTreeNode }) => {
            if (!option?.keyPath) {
              return h(
                FgTag,
                {
                  class: 'gedit-m-variable-selector-tag',
                  color: 'amber',
                  closable: !props.readonly,
                  prefixIcon: IconIssueStroked(),
                  onClose: () => emit('change', undefined),
                },
                () => props.config?.notFoundContent ?? 'Undefined'
              );
            }

            const rootIcon = renderIcon(option.rootMeta?.icon || option?.icon);
            const rootTitle = option.rootMeta?.title
              ? `${option.rootMeta?.title} ${option.isRoot ? '' : '-'} `
              : null;

            return h(FgPopover, {}, {
              default: () =>
                h(
                  FgTag,
                  {
                    class: 'gedit-m-variable-selector-tag',
                    prefixIcon: rootIcon,
                    closable: !props.readonly,
                    onClose: () => emit('change', undefined),
                  },
                  () => [
                    h('div', { class: 'gedit-m-variable-selector-root-title' }, rootTitle),
                    !option.isRoot
                      ? h(
                          'div',
                          { class: 'gedit-m-variable-selector-var-name in-selector' },
                          option.label
                        )
                      : null,
                  ]
                ),
              content: () =>
                h('div', { class: 'gedit-m-variable-selector-tag-pop' }, [
                  rootIcon,
                  h('div', { class: 'gedit-m-variable-selector-root-title' }, rootTitle),
                  h(
                    'div',
                    { class: 'gedit-m-variable-selector-var-name' },
                    option.keyPath.slice(1).join('.')
                  ),
                ]),
            });
          },
        }
      );
  },
});

(VariableSelectorImpl as typeof VariableSelectorImpl & { renderKey: string }).renderKey =
  'variable-selector-render-key';

export default VariableSelectorImpl;
</script>
