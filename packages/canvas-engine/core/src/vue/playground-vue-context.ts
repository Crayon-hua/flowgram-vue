/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import type { interfaces } from 'inversify';
import type { InjectionKey } from 'vue';

import type { Playground } from '../playground';

export const PlaygroundVueContextKey: InjectionKey<any> = Symbol('PlaygroundVueContext');

export const PlaygroundVueContainerKey: InjectionKey<interfaces.Container> = Symbol(
  'PlaygroundVueContainer'
);

export const PlaygroundVueRefKey: InjectionKey<Playground> = Symbol('PlaygroundVueRef');

/**
 * 当前 entity
 */
export const PlaygroundEntityContextKey: InjectionKey<any> = Symbol('PlaygroundEntityContext');
