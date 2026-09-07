/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorColumnConfig, TypeEditorColumnType, type RenderProps } from '../../../types';
import { useTypeDefinitionManager } from '../../../contexts';
import { typeEditorUtils, getComponentId } from '../utils';
import { useDisabled } from '../hooks/disabled';
import { toast } from '../../../utils/toast';

const cellProps = {
  rowData: { type: Object as PropType<RenderProps<IJsonSchema>['rowData']>, required: true },
  readonly: Boolean,
  onViewMode: { type: Function as PropType<() => void>, required: true },
  typeEditor: { type: Object as PropType<RenderProps<IJsonSchema>['typeEditor']>, required: true },
  onChildrenVisibleChange: {
    type: Function as PropType<(id: string, val: boolean) => void>,
    required: true,
  },
  onChange: { type: Function as PropType<() => void>, required: true },
  onEditMode: { type: Function as PropType<() => void>, required: true },
  unOpenKeys: { type: Object as PropType<Record<string, boolean>>, required: true },
  error: Boolean,
} as const;

export const KeyView = defineComponent({
  name: 'KeyView',
  props: cellProps,
  setup(props) {
    const typeService = useTypeDefinitionManager();
    return () => {
      const rowData = props.rowData;
      const disabled = useDisabled(TypeEditorColumnType.Key, rowData);
      const config = typeService.getTypeBySchema(rowData.self);
      const indent = (rowData.level + (config?.canAddField?.(rowData) ? 0 : 1)) * 16;
      return h(
        'div',
        {
          class: 'fg-type-key',
          id: getComponentId('key-text'),
          onClick: disabled ? undefined : () => props.onEditMode(),
        },
        [
          h('span', { class: 'fg-type-indent', style: { width: `${indent}px` } }),
          rowData.childrenCount
            ? h(
                'button',
                {
                  class: 'fg-type-icon-btn',
                  type: 'button',
                  onClick: (e: Event) => {
                    props.onChildrenVisibleChange(rowData.id, !props.unOpenKeys[rowData.id]);
                    e.stopPropagation();
                  },
                },
                props.unOpenKeys[rowData.id] ? '▸' : '▾'
              )
            : null,
          h(
            'span',
            { class: 'fg-type-key-text', title: disabled },
            typeEditorUtils.formateKey(rowData.key)
          ),
          !props.readonly && config?.canAddField?.(rowData)
            ? h(
                'button',
                {
                  class: 'fg-type-icon-btn',
                  type: 'button',
                  id: getComponentId('add-field'),
                  onClick: (e: Event) => {
                    e.stopPropagation();
                    const parent = config.getPropertiesParent?.(rowData.self);
                    if (!parent) {
                      return;
                    }
                    if (!parent.properties) {
                      parent.properties = {};
                    }
                    let index = -1;
                    Object.values(parent.properties).forEach((val) => {
                      index = Math.max(index, val.extra?.index || 0);
                    });
                    const [key, schema] = typeEditorUtils.genNewTypeSchema(index + 1);
                    parent.properties[key] = schema as IJsonSchema;
                    props.onChange();
                  },
                },
                '+'
              )
            : null,
        ]
      );
    };
  },
});

export const KeyEdit = defineComponent({
  name: 'KeyEdit',
  props: cellProps,
  setup(props) {
    return () =>
      h('input', {
        class: 'fg-type-input',
        id: getComponentId('key-edit'),
        autofocus: true,
        value: typeEditorUtils.formateKey(props.rowData.key),
        onBlur: (e: Event) => {
          const value = (e.target as HTMLInputElement).value;
          const newVal = typeEditorUtils.deFormateKey(value, props.rowData.key);
          if (newVal !== props.rowData.key && props.rowData.parent?.properties) {
            if (props.rowData.parent.properties[newVal]) {
              toast('The same key exists at the current level.', 'error');
              return;
            }
            props.rowData.parent.properties[newVal] =
              props.rowData.parent.properties[props.rowData.key];
            delete props.rowData.parent.properties[props.rowData.key];
          }
          props.onChange();
          props.onViewMode();
        },
      });
  },
});

export const TypeView = defineComponent({
  name: 'TypeView',
  props: cellProps,
  setup(props) {
    const typeService = useTypeDefinitionManager();
    return () => {
      const disabled = useDisabled(TypeEditorColumnType.Type, props.rowData);
      const typeConfig = typeService.getTypeBySchema(props.rowData.self);
      return h(
        'div',
        {
          class: 'fg-type-key',
          title: disabled,
          onClick: disabled ? undefined : () => props.onEditMode(),
        },
        [typeConfig?.getDisplayLabel?.(props.rowData) || 'Unknown']
      );
    };
  },
});

export const RequiredView = defineComponent({
  name: 'RequiredView',
  props: cellProps,
  setup(props) {
    return () => {
      const disabled = useDisabled(TypeEditorColumnType.Required, props.rowData);
      return h('div', { class: 'fg-type-center' }, [
        h('input', {
          type: 'checkbox',
          disabled: !!disabled,
          checked: !!props.rowData.isRequired,
          onChange: () => {
            const { parent } = props.rowData;
            if (!parent) {
              return;
            }
            if (!parent.required) {
              parent.required = [];
            }
            const idx = parent.required.findIndex((key) => key === props.rowData.key);
            if (idx !== -1) {
              parent.required.splice(idx, 1);
            } else {
              parent.required.push(props.rowData.key);
            }
            props.onChange();
          },
        }),
      ]);
    };
  },
});

export const DescriptionView = defineComponent({
  name: 'DescriptionView',
  props: cellProps,
  setup(props) {
    return () => {
      const disabled = useDisabled(TypeEditorColumnType.Description, props.rowData);
      return h(
        'div',
        {
          class: 'fg-type-key',
          title: disabled,
          onClick: disabled ? undefined : () => props.onEditMode(),
        },
        props.rowData.description || ''
      );
    };
  },
});

export const DescriptionEdit = defineComponent({
  name: 'DescriptionEdit',
  props: cellProps,
  setup(props) {
    return () =>
      h('input', {
        class: 'fg-type-input',
        autofocus: true,
        value: props.rowData.description,
        onBlur: (e: Event) => {
          props.rowData.self.description = (e.target as HTMLInputElement).value;
          props.onChange();
          props.onViewMode();
        },
      });
  },
});

export const DefaultView = defineComponent({
  name: 'DefaultView',
  props: cellProps,
  setup(props) {
    const typeService = useTypeDefinitionManager();
    return () => {
      const disabled = useDisabled(TypeEditorColumnType.Default, props.rowData);
      const config = typeService.getTypeBySchema(props.rowData.self);
      const text = config?.getValueText
        ? config.getValueText(props.rowData.self.default)
        : String(props.rowData.self.default ?? '');
      return h(
        'div',
        {
          class: 'fg-type-key',
          title: disabled,
          onClick: disabled ? undefined : () => props.onEditMode(),
        },
        text
      );
    };
  },
});

export const DefaultEdit = defineComponent({
  name: 'DefaultEdit',
  props: cellProps,
  setup(props) {
    const typeService = useTypeDefinitionManager();
    return () => {
      const config = typeService.getTypeBySchema(props.rowData.self);
      return (
        config?.getInputNode?.({
          value: props.rowData.self.default,
          type: props.rowData.self,
          onChange: (v) => {
            props.rowData.self.default = v;
          },
          onSubmit: () => {
            props.onChange();
            props.onViewMode();
          },
        }) || null
      );
    };
  },
});

export const ValueView = defineComponent({
  name: 'ValueView',
  props: cellProps,
  setup(props) {
    return () =>
      h(
        'div',
        { class: 'fg-type-key', onClick: () => props.onEditMode() },
        String(props.rowData.self?.extra?.value ?? '')
      );
  },
});

export const OperateView = defineComponent({
  name: 'OperateView',
  props: cellProps,
  setup(props) {
    return () => {
      const disabled = useDisabled(TypeEditorColumnType.Operate, props.rowData);
      return h('div', { class: 'fg-type-center' }, [
        h(
          'button',
          {
            class: 'fg-type-icon-btn',
            type: 'button',
            id: getComponentId('remove-field'),
            disabled: !!disabled,
            onClick: () => {
              if (!props.rowData.parent?.properties) {
                return;
              }
              delete props.rowData.parent.properties[props.rowData.key];
              typeEditorUtils.sortProperties(props.rowData.parent);
              props.onChange();
            },
          },
          '✕'
        ),
      ]);
    };
  },
});

export const PrivateView = defineComponent({
  name: 'PrivateView',
  props: cellProps,
  setup(props) {
    return () =>
      h('div', { class: 'fg-type-center' }, [
        h('input', {
          type: 'checkbox',
          checked: !!props.rowData.extra?.private,
          onChange: () => {
            if (!props.rowData.extra) {
              props.rowData.extra = {};
            }
            props.rowData.extra.private = !props.rowData.extra.private;
            props.onChange();
          },
        }),
      ]);
  },
});

export const keyColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Key,
  label: 'Key',
  width: 43,
  viewRender: KeyView,
  editRender: KeyEdit,
};

export const typeColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Type,
  label: 'Type',
  width: 20,
  viewRender: TypeView,
};

export const requiredColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Required,
  label: 'Required',
  width: 11,
  viewRender: RequiredView,
};

export const descriptionColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Description,
  width: 15,
  label: 'Description',
  viewRender: DescriptionView,
  editRender: DescriptionEdit,
};

export const defaultColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Default,
  width: 15,
  label: 'Default',
  viewRender: DefaultView,
  editRender: DefaultEdit,
};

export const valueColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Value,
  width: 15,
  label: 'Value',
  viewRender: ValueView,
};

export const operateColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Operate,
  label: 'Operate',
  width: 11,
  focusable: false,
  viewRender: OperateView,
};

export const privateColumnConfig: TypeEditorColumnConfig<IJsonSchema> = {
  type: TypeEditorColumnType.Private,
  label: 'Private',
  width: 11,
  viewRender: PrivateView,
  info: () => 'Private under the current project.',
};

export const columnConfigs = [
  keyColumnConfig,
  typeColumnConfig,
  requiredColumnConfig,
  descriptionColumnConfig,
  privateColumnConfig,
  valueColumnConfig,
  defaultColumnConfig,
  operateColumnConfig,
];
