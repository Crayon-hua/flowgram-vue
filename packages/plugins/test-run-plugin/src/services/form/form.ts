/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { h, type Component, type VNode } from 'vue';
import { nanoid } from 'nanoid';
import { injectable, inject } from 'inversify';
import { Emitter } from '@flowgram-vue/utils';

import { TestRunConfig } from '../config';
import { FormSchema, FormEngine, type FormInstance, type FormEngineProps } from '../../form-engine';

export type FormRenderProps = Omit<
  FormEngineProps,
  'schema' | 'components' | 'onMounted' | 'onUnmounted'
>;

@injectable()
export class TestRunFormEntity {
  @inject(TestRunConfig) private readonly config: TestRunConfig;

  private _schema: FormSchema;

  private initialized = false;

  id = nanoid();

  form: FormInstance | null = null;

  onFormMountedEmitter = new Emitter<FormInstance>();

  onFormMounted = this.onFormMountedEmitter.event;

  onFormUnmountedEmitter = new Emitter<void>();

  onFormUnmounted = this.onFormUnmountedEmitter.event;

  get schema() {
    return this._schema;
  }

  init(options: { schema: FormSchema }) {
    if (this.initialized) return;

    this._schema = options.schema;
    this.initialized = true;
  }

  render(props?: FormRenderProps): VNode | null {
    if (!this.initialized) {
      return null;
    }
    const { children, ...restProps } = props || {};
    return h(
      FormEngine as Component,
      {
        schema: this.schema,
        components: this.config.components,
        onMounted: (instance: FormInstance) => {
          this.form = instance;
          this.onFormMountedEmitter.fire(instance);
        },
        onUnmounted: this.onFormUnmountedEmitter.fire.bind(this.onFormUnmountedEmitter),
        ...restProps,
      },
      () => children as any
    );
  }

  dispose() {
    this._schema = {};
    this.form = null;
    this.onFormMountedEmitter.dispose();
    this.onFormUnmountedEmitter.dispose();
  }
}
