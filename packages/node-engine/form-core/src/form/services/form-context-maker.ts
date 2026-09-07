/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { inject, injectable } from 'inversify';
import { injectPlaygroundContext, PlaygroundContext } from '@flowgram-vue/core';

import { NodeEngineContext } from '../../node/node-engine-context';
import { FormItem } from '../models/form-item';
import { type FormItemMaterialContext } from '../models/form-item-material-context';

@injectable()
export class FormContextMaker {
  @inject(NodeEngineContext) readonly nodeEngineContext: NodeEngineContext;

  @injectPlaygroundContext() readonly playgroundContext: PlaygroundContext;

  makeFormItemMaterialContext(
    formItem: FormItem,
    options?: { getIndex: () => number | undefined }
  ): FormItemMaterialContext {
    return {
      meta: formItem.meta,
      path: formItem.path,
      readonly: this.nodeEngineContext.readonly,
      getFormItemValueByPath: formItem.formModel.getFormItemValueByPath.bind(formItem.formModel),
      onFormValidate: formItem.formModel.onValidate.bind(formItem.formModel),
      form: formItem.formModel,
      node: formItem.formModel.flowNodeEntity,
      playgroundContext: this.playgroundContext,
      index: options?.getIndex(),
    };
  }
}
