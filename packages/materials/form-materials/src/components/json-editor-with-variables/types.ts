/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { type CodeEditorPropsType } from '@/components/code-editor';

export type JsonEditorWithVariablesProps = Omit<CodeEditorPropsType, 'languageId'>;
