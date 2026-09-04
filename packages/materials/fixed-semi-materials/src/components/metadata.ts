/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type Component } from 'vue';
import { nanoid } from 'nanoid';

import {
  BiBootstrapReboot,
  BiCloud,
  FeAlignCenter,
  IconParkRightBranch,
  IconStyleBorder,
  PhCircleBold,
} from '../assets';

export interface NodeMeta {
  type: string;
  label: string;
  icon: Component;
  schemaType?: string;
  branchEnd?: boolean;
  blocks?: () => Array<{ id: string }>;
}

const metadata = {
  nodes: [
    {
      type: 'start',
      label: 'Start',
      icon: IconStyleBorder,
    },
    {
      type: 'dynamicSplit',
      label: 'Split Branch',
      icon: IconParkRightBranch,
      blocks() {
        return [{ id: nanoid(5) }, { id: nanoid(5) }];
      },
    },
    {
      type: 'end',
      label: 'Branch End',
      icon: FeAlignCenter,
      branchEnd: true,
    },
    {
      type: 'loop',
      schemaType: 'loop',
      label: 'Loop',
      icon: BiBootstrapReboot,
    },
    {
      type: 'tryCatch',
      schemaType: 'tryCatch',
      label: 'TryCatch',
      icon: IconParkRightBranch,
      blocks() {
        return [
          { id: `try_${nanoid(5)}` },
          { id: `catch_${nanoid(5)}` },
          { id: `catch_${nanoid(5)}` },
        ];
      },
    },
    {
      type: 'noop',
      label: 'Noop Node',
      icon: BiCloud,
    },
    {
      type: 'end',
      label: 'End',
      icon: PhCircleBold,
    },
  ] as NodeMeta[],
  find(type: string) {
    return metadata.nodes.find((m) => m.type === type);
  },
};

export function renderMetaIcon(icon: Component) {
  return h(icon);
}

export default metadata;
