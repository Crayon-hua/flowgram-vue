/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { vi } from 'vitest';

vi.mock('monaco-editor', () => ({
  editor: {
    create: vi.fn(),
    defineTheme: vi.fn(),
  },
}));

vi.mock('@guolao/vue-monaco-editor', () => ({
  VueMonacoEditor: {
    name: 'VueMonacoEditor',
    props: ['value', 'language', 'theme', 'options', 'width', 'height'],
    emits: ['update:value', 'mount', 'change'],
    template:
      '<textarea class="monaco-mock" :value="value" @input="$emit(\'update:value\', $event.target.value)" />',
  },
  loader: { config: vi.fn() },
}));
