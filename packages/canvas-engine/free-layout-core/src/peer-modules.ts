/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

/**
 * Wave 3 并行：`form-core` / `node` / `reactive` 在主仓仍可能是占位包。
 * 真实导出存在时原样透传；否则提供最小回退，保证本包可加载、inversify 可注入。
 */
import type { FlowNodeEntity } from '@flowgram.ai/document';
import * as FormCore from '@flowgram.ai/form-core';
import * as NodeEngine from '@flowgram.ai/node';
import * as Reactive from '@flowgram.ai/reactive';

const formCore = FormCore as Record<string, any>;
const nodeEngine = NodeEngine as Record<string, any>;
const reactive = Reactive as Record<string, any>;

export class FallbackNodeEngineContext {
  readonly = false;
}

export const NodeEngineContext: {
  new (): { readonly: boolean };
} = formCore.NodeEngineContext ?? FallbackNodeEngineContext;

export type NodeEngineContext = InstanceType<typeof NodeEngineContext>;

export type FormMeta = any;
export type FormMetaOrFormMetaGenerator = any;
export type FlowNodeFormData = any;
export type FlowNodeErrorData = any;

export const FlowNodeFormData: any =
  formCore.FlowNodeFormData ??
  class FlowNodeFormDataFallback {
    static type = 'flow-node-form-data';
    formModel = { initialized: false };
    createForm(): void {}
    updateFormValues(): void {}
    toJSON(): undefined {
      return undefined;
    }
    onDataChange(): { dispose(): void } {
      return { dispose() {} };
    }
  };

export const FlowNodeErrorData: any =
  formCore.FlowNodeErrorData ??
  class FlowNodeErrorDataFallback {
    static type = 'flow-node-error-data';
    getError(): undefined {
      return undefined;
    }
  };

export interface NodeFormProps<TValues = any> {
  initialValues: TValues;
  values: TValues;
  state: any;
  getValueIn(name: string): any;
  setValueIn(name: string, value: any): void;
  updateFormValues(values: any): void;
  render: () => unknown;
  onFormValuesChange: (cb: () => void) => { dispose(): void };
  validate: () => Promise<boolean>;
  onValidate: any;
  onFormValueChangeIn(name: string, cb: (...args: any[]) => void): { dispose(): void };
}

export function getNodeForm<TValues = any>(
  node: FlowNodeEntity
): NodeFormProps<TValues> | undefined {
  if (typeof nodeEngine.getNodeForm === 'function') {
    return nodeEngine.getNodeForm(node);
  }
  return undefined;
}

export function useObserve<T extends Record<string, any>>(value: T | undefined): T {
  if (typeof reactive.useObserve === 'function') {
    return reactive.useObserve(value);
  }
  return (value ?? {}) as T;
}
