/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import z from 'zod';

import { WorkflowOutputs } from '../../runtime';
import { FlowGramAPIDefine } from '../type';
import { WorkflowZodSchema } from '../schema';
import { FlowGramAPIName, FlowGramAPIMethod, FlowGramAPIModule } from '../constant';

export interface TaskResultInput {
  taskID: string;
}

export type TaskResultOutput = WorkflowOutputs | undefined;

export const TaskResultDefine: FlowGramAPIDefine = {
  name: FlowGramAPIName.TaskResult,
  method: FlowGramAPIMethod.GET,
  path: '/task/result',
  module: FlowGramAPIModule.Task,
  schema: {
    input: z.object({
      taskID: z.string(),
    }),
    output: WorkflowZodSchema.Outputs,
  },
};
