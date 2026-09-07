/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { computed, h, type ComputedRef, type VNode } from 'vue';
import {
  IJsonSchema,
  JsonSchemaTypeManager,
  JsonSchemaUtils,
  useTypeManager,
} from '@flowgram-vue/json-schema';
import { ASTMatch, BaseVariableField, useAvailableVariables } from '@flowgram-vue/variable-core';

import type { FgTreeNode } from '@/ui';

import { useVariableSelectorContext } from './context';

type VariableField = BaseVariableField<{
  icon?: string | VNode;
  title?: string;
  disabled?: boolean;
}>;

export function useVariableTree(params: {
  includeSchema?: IJsonSchema | IJsonSchema[];
  excludeSchema?: IJsonSchema | IJsonSchema[];
  skipVariable?: (variable: VariableField) => boolean;
}): ComputedRef<FgTreeNode[]> {
  const context = useVariableSelectorContext();
  const typeManager = useTypeManager() as JsonSchemaTypeManager;
  const variables = useAvailableVariables();

  const getVariableTypeIcon = (variable: VariableField) => {
    if (variable.meta?.icon) {
      if (typeof variable.meta.icon === 'string') {
        return h('img', {
          style: { marginRight: '8px' },
          width: 12,
          height: 12,
          src: variable.meta.icon,
        });
      }
      return variable.meta.icon;
    }

    const schema = JsonSchemaUtils.astToSchema(variable.type, { drilldownObject: false });
    return typeManager.getDisplayIcon(schema || {});
  };

  return computed(() => {
    const includeSchema = params.includeSchema ?? context.includeSchema;
    const excludeSchema = params.excludeSchema ?? context.excludeSchema;
    const skipVariable = params.skipVariable ?? context.skipVariable;

    const renderVariable = (
      variable: VariableField,
      parentFields: VariableField[] = []
    ): FgTreeNode | null => {
      const type = variable?.type;

      if (!type) {
        return null;
      }

      let children: FgTreeNode[] | undefined;

      if (ASTMatch.isObject(type)) {
        children = (type.properties || [])
          .map((_property) => renderVariable(_property as VariableField, [...parentFields, variable]))
          .filter(Boolean) as FgTreeNode[];
      }

      const keyPath = [...parentFields.map((_field) => _field.key), variable.key];
      const key = keyPath.join('.');

      const isSchemaInclude = includeSchema
        ? JsonSchemaUtils.isASTMatchSchema(type, includeSchema)
        : true;
      const isSchemaExclude = excludeSchema
        ? JsonSchemaUtils.isASTMatchSchema(type, excludeSchema)
        : false;
      const isCustomSkip = skipVariable ? skipVariable(variable) : false;
      const isMetaDisabled = variable.meta?.disabled;
      const isSchemaMatch = isSchemaInclude && !isSchemaExclude && !isCustomSkip && !isMetaDisabled;

      if (!isSchemaMatch && !children?.length) {
        return null;
      }

      return {
        key,
        label: variable.meta?.title || variable.key,
        value: key,
        keyPath,
        icon: getVariableTypeIcon(variable),
        children,
        disabled: !isSchemaMatch,
        rootMeta: parentFields[0]?.meta || variable.meta,
        isRoot: !parentFields?.length,
      };
    };

    return [...variables.value.slice(0).reverse()]
      .map((_variable) => renderVariable(_variable as VariableField))
      .filter(Boolean) as FgTreeNode[];
  });
}
