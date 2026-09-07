<script lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent, h, type PropType, type CSSProperties } from 'vue';
import {
  JsonSchemaUtils,
  IJsonSchema,
  useTypeManager,
  type JsonSchemaTypeManager,
} from '@flowgram-vue/json-schema';

import { IFlowConstantRefValue, IFlowConstantValue } from '@/shared';
import { InjectVariableSelector } from '@/components/variable-selector';
import { TypeSelector } from '@/components/type-selector';
import { ConstantInput, type ConstantInputStrategy } from '@/components/constant-input';
import { FgIconButton, IconSetting } from '@/ui';

import { useIncludeSchema, useRefVariable, useSelectSchema } from './hooks';
import './styles.css';

const DEFAULT_VALUE: IFlowConstantValue = {
  type: 'constant',
  content: '',
  schema: { type: 'string' },
};

const DynamicValueInputImpl = defineComponent({
  name: 'DynamicValueInput',
  props: {
    value: { type: Object as PropType<IFlowConstantRefValue> },
    onChange: { type: Function as PropType<(value?: IFlowConstantRefValue) => void>, required: true },
    readonly: { type: Boolean, default: false },
    hasError: { type: Boolean, default: false },
    style: { type: Object as PropType<CSSProperties> },
    schema: { type: Object as PropType<IJsonSchema> },
    constantProps: { type: Object as PropType<{ strategies?: ConstantInputStrategy[]; schema?: IJsonSchema; [key: string]: any }> },
  },
  setup(props) {
    const refVariable = useRefVariable(props.value);
    const [selectSchema, setSelectSchema] = useSelectSchema(
      props.schema,
      props.constantProps,
      props.value
    );
    const includeSchema = useIncludeSchema(props.schema);
    const typeManager = useTypeManager() as JsonSchemaTypeManager;

    return () => {
      const renderTypeSelector = () => {
        if (props.schema) {
          return h(TypeSelector, { value: props.schema, readonly: true });
        }
        if (props.value?.type === 'ref') {
          const schema = refVariable.value?.type
            ? JsonSchemaUtils.astToSchema(refVariable.value?.type)
            : undefined;
          return h(TypeSelector, { value: schema, readonly: true });
        }
        return h(TypeSelector, {
          value: selectSchema.value,
          readonly: props.readonly,
          onChange: (_v) => {
            setSelectSchema(_v || { type: 'string' });
            const schema = _v || { type: 'string' };
            let content = typeManager.getDefaultValue(schema);
            if (_v?.type === 'object') {
              content = '{}';
            }
            if (_v?.type === 'array') {
              content = '[]';
            }
            props.onChange?.({
              type: 'constant',
              content,
              schema,
            });
          },
        });
      };

      const renderMain = () => {
        if (props.value?.type === 'ref') {
          return h(InjectVariableSelector, {
            style: { width: '100%' },
            value: props.value?.content,
            includeSchema: includeSchema.value,
            readonly: props.readonly,
            onChange: (_v: string[] | undefined) =>
              props.onChange?.(_v ? { type: 'ref', content: _v } : DEFAULT_VALUE),
          });
        }

        const constantSchema = props.schema || selectSchema.value || { type: 'string' };

        return h(ConstantInput, {
          value: props.value?.content,
          schema: constantSchema,
          readonly: props.readonly,
          fallbackRenderer: defineComponent({
            setup() {
              return () =>
                h(InjectVariableSelector, {
                  style: { width: '100%' },
                  includeSchema: includeSchema.value,
                  readonly: props.readonly,
                  onChange: (_v: string[] | undefined) =>
                    props.onChange?.(_v ? { type: 'ref', content: _v } : DEFAULT_VALUE),
                });
            },
          }),
          ...(props.constantProps || {}),
          strategies: [...(props.constantProps?.strategies || [])],
          onChange: (_v: unknown) =>
            props.onChange?.({ type: 'constant', content: _v, schema: constantSchema }),
        });
      };

      const renderTrigger = () =>
        h(InjectVariableSelector, {
          style: { width: '100%' },
          value: props.value?.type === 'ref' ? props.value?.content : undefined,
          includeSchema: includeSchema.value,
          readonly: props.readonly,
          triggerRender: () =>
            h(FgIconButton, { disabled: props.readonly, icon: IconSetting() }),
          onChange: (_v: string[] | undefined) => props.onChange?.({ type: 'ref', content: _v }),
        });

      return h('div', { class: 'gedit-m-dynamic-value-input-container', style: props.style }, [
        h('div', { class: 'gedit-m-dynamic-value-input-type' }, [renderTypeSelector()]),
        h('div', { class: 'gedit-m-dynamic-value-input-main' }, [renderMain()]),
        h('div', { class: 'gedit-m-dynamic-value-input-trigger' }, [renderTrigger()]),
      ]);
    };
  },
});

(DynamicValueInputImpl as typeof DynamicValueInputImpl & { renderKey: string }).renderKey =
  'dynamic-value-input-render-key';

export default DynamicValueInputImpl;
</script>
