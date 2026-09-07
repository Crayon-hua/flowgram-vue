/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { IJsonSchema } from '@flowgram-vue/json-schema';

import { ModeValueConfig, TypeEditorMode, TypeEditorProp, TypeEditorValue } from '../type';
import { modeValueConfig } from '../mode';
import { extraDeFormatter, extraFormatter, Formatter } from '../formatter';
import { traverseIJsonSchema } from '../../../services/utils';

export const useFormatter = <Mode extends TypeEditorMode, TypeSchema extends Partial<IJsonSchema>>({
  extraConfig = {},
  mode,
}: Pick<TypeEditorProp<Mode, TypeSchema>, 'mode' | 'extraConfig'>) => {
  const { useExtra } = extraConfig;
  const modeConfig = modeValueConfig.find((v) => v.mode === mode)! as unknown as ModeValueConfig<
    Mode,
    TypeSchema
  >;

  const formatter = (value: TypeEditorValue<Mode, TypeSchema> | undefined) => {
    const originSchema = value && modeConfig.convertValueToSchema(value as never);
    let res = originSchema ? JSON.parse(JSON.stringify(originSchema)) : originSchema;
    const formatters: Formatter[] = [];
    if (useExtra) {
      formatters.push(extraFormatter);
    }
    if (formatters.length !== 0 && res) {
      traverseIJsonSchema(res, (type) => {
        formatters.forEach((f) => f(type));
      });
    }
    return res;
  };

  const deFormatter = (originSchema: TypeSchema | undefined) => {
    let schema = originSchema ? JSON.parse(JSON.stringify(originSchema)) : originSchema;
    const formatters: Formatter[] = [];
    if (useExtra) {
      formatters.push(extraDeFormatter);
    }
    if (formatters.length !== 0 && schema) {
      traverseIJsonSchema(schema, (type) => {
        formatters.forEach((f) => f(type));
      });
    }
    return schema && modeConfig.convertSchemaToValue(schema as TypeSchema);
  };

  return { formatter, deFormatter, modeConfig };
};
