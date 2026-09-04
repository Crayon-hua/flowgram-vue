/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { IInputsValues } from '@/shared/flow-value';
import { type PromptEditorPropsType } from '@/components/prompt-editor';

export interface PromptEditorWithInputsProps extends PromptEditorPropsType {
  inputsValues: IInputsValues;
}
