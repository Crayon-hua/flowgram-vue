/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { InjectionKey } from 'vue';

import type { PanelEntity } from './services/panel-factory';

export const PanelContextKey: InjectionKey<PanelEntity> = Symbol('PanelContext');
