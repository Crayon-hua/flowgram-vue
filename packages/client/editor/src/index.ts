/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import 'reflect-metadata';
import { FormModelV2 } from '@flowgram-vue/node';

/* 核心 模块导出 */
export * from '@flowgram-vue/utils';
export * from '@flowgram-vue/core';
export * from '@flowgram-vue/document';
export * from '@flowgram-vue/renderer';
export * from '@flowgram-vue/variable-plugin';
export * from '@flowgram-vue/shortcuts-plugin';
export * from '@flowgram-vue/background-plugin';
export * from '@flowgram-vue/node-core-plugin';
export * from '@flowgram-vue/i18n-plugin';
export {
  ReactiveState,
  ReactiveBaseState,
  Tracker,
  useReactiveState,
  useReadonlyReactiveState,
  useObserve,
  observe,
} from '@flowgram-vue/reactive';
export {
  type interfaces,
  injectable,
  postConstruct,
  named,
  Container,
  ContainerModule,
  AsyncContainerModule,
  inject,
  multiInject,
} from 'inversify';

export { FlowNodeFormData, NodeRender, type NodeRenderProps } from '@flowgram-vue/form-core';

export type {
  FormState,
  FieldState,
  FieldArrayRenderProps,
  FieldRenderProps,
  FormRenderProps,
  Validate,
  FormControl,
  FieldName,
  FieldError,
  FieldWarning,
  IField,
  IFieldArray,
  IForm,
  Errors,
  Warnings,
} from '@flowgram-vue/form';

export {
  Form,
  Field,
  FieldArray,
  useForm,
  useField,
  useCurrentField,
  useCurrentFieldState,
  useFieldValidate,
  useWatch,
  ValidateTrigger,
  FeedbackLevel,
} from '@flowgram-vue/form';
export * from '@flowgram-vue/node';
export { FormModelV2 as FormModel };

/**
 * 固定布局模块导出
 */
export * from './preset';
export * from './components';
export * from './hooks';
export * from './clients';

/**
 * Plugin 导出
 */

export * from '@flowgram-vue/node-variable-plugin';

export {
  createPlaygroundVuePreset,
  PlaygroundVue,
  PlaygroundVueContent,
  type PlaygroundVueProps,
  type PlaygroundRef,
} from '@flowgram-vue/playground-vue';
