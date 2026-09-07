<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, defineComponent, h, ref, type PropType } from 'vue';
import { IJsonSchema, JsonSchemaTypeManager, useTypeManager } from '@flowgram-vue/json-schema';
import { I18n } from '@flowgram-vue/i18n';

import { InjectTypeSelector } from '@/components/type-selector';
import { BlurInput } from '@/components/blur-input';
import {
  FgCheckbox,
  FgIconButton,
  IconAddChildren,
  IconChevronDown,
  IconChevronRight,
  IconExpand,
  IconMinus,
  IconShrink,
} from '@/ui';

import type { ConfigType, PropertyValueType } from './types';
import { usePropertiesEdit } from './hooks';
import DefaultValue from './default-value.vue';

function getSchemaDefaultValue(
  typeManager: JsonSchemaTypeManager,
  schema: Partial<IJsonSchema> | undefined
) {
  if (schema?.type === 'object') {
    return '{}';
  }
  if (schema?.type === 'array') {
    return '[]';
  }
  return typeManager.getDefaultValue(schema || {});
}

const PropertyEdit = defineComponent({
  name: 'PropertyEdit',
  props: {
    value: { type: Object as PropType<PropertyValueType> },
    config: { type: Object as PropType<ConfigType> },
    onChange: { type: Function as PropType<(value: PropertyValueType) => void> },
    onRemove: { type: Function as PropType<() => void> },
    readonly: { type: Boolean, default: false },
    $isLast: { type: Boolean, default: false },
    $level: { type: Number, default: 0 },
  },
  setup(props) {
    const expand = ref(false);
    const collapse = ref(false);
    const typeManagerInner = useTypeManager() as JsonSchemaTypeManager;
    const typeSelectorValue = computed(() => ({
      type: props.value?.type,
      items: props.value?.items,
    }));
    const nested = usePropertiesEdit(props.value, props.onChange);
    const showCollapse = computed(
      () => nested.canAddField.value && nested.propertyList.value.length > 0
    );

    const onFieldChange = (key: string, next: unknown) => {
      props.onChange?.({
        ...(props.value || {}),
        [key]: next,
      });
    };

    return () =>
      h('div', { style: { display: 'contents' } }, [
        h(
          'div',
          {
            class: `gedit-m-json-schema-editor-tree-item-left ${props.$level > 0 ? 'show-line' : ''} ${
              props.$isLast ? 'is-last' : ''
            } ${showCollapse.value ? 'show-collapse' : ''}`,
          },
          showCollapse.value
            ? [
                h(
                  'div',
                  {
                    class: 'gedit-m-json-schema-editor-collapse-trigger',
                    onClick: () => {
                      collapse.value = !collapse.value;
                    },
                  },
                  [collapse.value ? h(IconChevronDown) : h(IconChevronRight)]
                ),
              ]
            : []
        ),
        h('div', { class: 'gedit-m-json-schema-editor-tree-item-right' }, [
          h('div', { class: 'gedit-m-json-schema-editor-tree-item-main' }, [
            h('div', { class: 'gedit-m-json-schema-editor-row' }, [
              h('div', { class: 'gedit-m-json-schema-editor-name' }, [
                h(BlurInput, {
                  disabled: props.readonly,
                  placeholder: props.config?.placeholder ?? I18n.t('Input Variable Name'),
                  value: props.value?.name,
                  onChange: (v: string) => onFieldChange('name', v),
                }),
              ]),
              h('div', { class: 'gedit-m-json-schema-editor-type' }, [
                h(InjectTypeSelector, {
                  value: typeSelectorValue.value,
                  readonly: props.readonly,
                  onChange: (_value?: Partial<IJsonSchema>) => {
                    const nextTypeSchema = _value || {};
                    props.onChange?.({
                      ...(props.value || {}),
                      ...nextTypeSchema,
                      default: getSchemaDefaultValue(typeManagerInner, nextTypeSchema),
                    });
                  },
                }),
              ]),
              h('div', { class: 'gedit-m-json-schema-editor-required' }, [
                h(FgCheckbox, {
                  disabled: props.readonly,
                  checked: props.value?.isPropertyRequired,
                  onChange: (checked: boolean) => onFieldChange('isPropertyRequired', checked),
                }),
              ]),
              h('div', { class: 'gedit-m-json-schema-editor-actions' }, [
                h(FgIconButton, {
                  disabled: props.readonly,
                  icon: expand.value ? IconShrink() : IconExpand(),
                  onClick: () => {
                    expand.value = !expand.value;
                  },
                }),
                nested.canAddField.value
                  ? h(FgIconButton, {
                      disabled: props.readonly,
                      icon: IconAddChildren(),
                      onClick: () => {
                        nested.onAddProperty();
                        collapse.value = true;
                      },
                    })
                  : null,
                h(FgIconButton, {
                  disabled: props.readonly,
                  icon: IconMinus(),
                  onClick: () => props.onRemove?.(),
                }),
              ]),
            ]),
            expand.value
              ? h('div', { class: 'gedit-m-json-schema-editor-expand-detail' }, [
                  h('div', { class: 'gedit-m-json-schema-editor-label' }, [
                    props.config?.descTitle ?? I18n.t('Description'),
                  ]),
                  h(BlurInput, {
                    disabled: props.readonly,
                    value: props.value?.description,
                    placeholder:
                      props.config?.descPlaceholder ?? I18n.t('Help LLM to understand the property'),
                    onChange: (v: string) => onFieldChange('description', v),
                  }),
                  props.$level === 0
                    ? h('div', {}, [
                        h(
                          'div',
                          { class: 'gedit-m-json-schema-editor-label', style: { marginTop: '10px' } },
                          props.config?.defaultValueTitle ?? I18n.t('Default Value')
                        ),
                        h('div', { class: 'gedit-m-json-schema-editor-default-value-wrapper' }, [
                          h(DefaultValue, {
                            value: props.value?.default,
                            schema: props.value,
                            placeholder:
                              props.config?.defaultValuePlaceholder ?? I18n.t('Default Value'),
                            onChange: (v: unknown) => onFieldChange('default', v),
                          }),
                        ]),
                      ])
                    : null,
                ])
              : null,
          ]),
          showCollapse.value
            ? h(
                'div',
                {
                  class: `gedit-m-json-schema-editor-collapsible ${collapse.value ? 'collapse' : ''}`,
                },
                [
                  h(
                    'div',
                    { class: 'gedit-m-json-schema-editor-tree-items shrink' },
                    nested.propertyList.value.map((_property, index) =>
                      h(PropertyEdit, {
                        readonly: props.readonly,
                        key: _property.key,
                        value: _property,
                        config: props.config,
                        $level: (props.$level || 0) + 1,
                        $isLast: index === nested.propertyList.value.length - 1,
                        onChange: (_v: PropertyValueType) => {
                          nested.onEditProperty(_property.key!, _v);
                        },
                        onRemove: () => {
                          nested.onRemoveProperty(_property.key!);
                        },
                      })
                    )
                  ),
                ]
              )
            : null,
        ]),
      ]);
  },
});

export default PropertyEdit;
</script>
