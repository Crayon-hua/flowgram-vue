/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { FlowNodeVariableData } from '@flowgram.ai/variable-layout';
import { type FlowNodeRegistry } from '@flowgram.ai/document';
import { DataEvent, type Effect, type EffectOptions } from '@flowgram.ai/node';

export const syncVariableTitle: EffectOptions[] = [
  {
    event: DataEvent.onValueChange,
    effect: (({ value, context }) => {
      context.node.getData(FlowNodeVariableData).allScopes.forEach((_scope) => {
        _scope.output.variables.forEach((_var) => {
          _var.updateMeta({
            ...(_var.meta || {}),
            title: value || context.node.id,
            icon: context.node.getNodeRegistry<FlowNodeRegistry>().info?.icon,
          });
        });
      });
    }) as Effect,
  },
];
