/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, ref, watch } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';
import { useScopeAvailable } from '@flowgram-vue/variable-core';

import { IFlowConstantRefValue } from '@/shared';

export function useRefVariable(value?: IFlowConstantRefValue) {
  const available = useScopeAvailable();
  return computed(() => {
    if (value?.type === 'ref') {
      return available.value.getByKeyPath(value.content);
    }
    return undefined;
  });
}

export function useSelectSchema(
  schemaFromProps?: IJsonSchema,
  constantProps?: {
    schema?: IJsonSchema;
  },
  value?: IFlowConstantRefValue
) {
  let defaultSelectSchema = schemaFromProps || constantProps?.schema || { type: 'string' };
  if (value?.type === 'constant') {
    defaultSelectSchema = value?.schema || defaultSelectSchema;
  }

  const changeVersion = ref(0);
  const effectVersion = ref(0);
  const selectSchema = ref(defaultSelectSchema);

  watch(
    () => value,
    () => {
      effectVersion.value += 1;
      if (changeVersion.value === effectVersion.value) {
        return;
      }
      effectVersion.value = changeVersion.value;

      if (value?.type === 'constant' && value?.schema) {
        selectSchema.value = value?.schema;
      }
    }
  );

  const setSelectSchemaWithVersionUpdate = (schema: IJsonSchema) => {
    selectSchema.value = schema;
    changeVersion.value += 1;
  };

  return [selectSchema, setSelectSchemaWithVersionUpdate] as const;
}

export function useIncludeSchema(schemaFromProps?: IJsonSchema) {
  return computed(() => {
    if (!schemaFromProps) {
      return;
    }
    if (schemaFromProps?.type === 'number') {
      return [schemaFromProps, { type: 'integer' }];
    }
    return { ...schemaFromProps, extra: { weak: true, ...schemaFromProps?.extra } };
  });
}
