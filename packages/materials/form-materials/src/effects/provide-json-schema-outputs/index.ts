/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { JsonSchemaUtils, IJsonSchema } from '@flowgram-vue/json-schema';
import { ASTFactory } from '@flowgram-vue/variable-core';
import { createEffectFromVariableProvider } from '@flowgram-vue/node-variable-plugin';
import { type FlowNodeRegistry } from '@flowgram-vue/document';
import { type EffectOptions } from '@flowgram-vue/node';

export const provideJsonSchemaOutputs: EffectOptions[] = createEffectFromVariableProvider({
  parse: (value: IJsonSchema, ctx) => [
    ASTFactory.createVariableDeclaration({
      key: `${ctx.node.id}`,
      meta: {
        title: ctx.form?.getValueIn('title') || ctx.node.id,
        icon: ctx.node.getNodeRegistry<FlowNodeRegistry>().info?.icon,
      },
      type: JsonSchemaUtils.schemaToAST(value),
    }),
  ],
});
