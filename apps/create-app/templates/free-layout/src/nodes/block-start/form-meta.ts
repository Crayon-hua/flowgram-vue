/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { h } from 'vue';

export const renderForm = () =>
  h(
    'div',
    {
      style: {
        width: '60px',
        height: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    [
      h(
        'div',
        {
          style: {
            width: '40px',
            height: '40px',
            cursor: 'move',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          },
        },
        'START'
      ),
    ]
  );

export const formMeta = {
  render: renderForm,
};
