/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { IJsonSchema } from '@flowgram-vue/json-schema';

export interface JsonSchemaCreatorProps {
  onSchemaCreate?: (schema: IJsonSchema) => void;
}
