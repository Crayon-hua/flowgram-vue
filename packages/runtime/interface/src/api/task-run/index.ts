/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import z from 'zod';

import { WorkflowInputs } from '../../runtime';
import { FlowGramAPIDefine } from '../type';
import { WorkflowZodSchema } from '../schema';
import { FlowGramAPIMethod, FlowGramAPIModule, FlowGramAPIName } from '../constant';

export interface TaskRunInput {
  inputs: WorkflowInputs;
  schema: string;
}

export interface TaskRunOutput {
  taskID: string;
}

export const TaskRunDefine: FlowGramAPIDefine = {
  name: FlowGramAPIName.TaskRun,
  method: FlowGramAPIMethod.POST,
  path: '/task/run',
  module: FlowGramAPIModule.Task,
  schema: {
    input: z.object({
      schema: z.string(),
      inputs: WorkflowZodSchema.Inputs,
    }),
    output: z.object({
      taskID: z.string(),
    }),
  },
};
