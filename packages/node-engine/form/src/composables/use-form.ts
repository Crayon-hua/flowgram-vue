/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Form } from '../types';
import { toForm } from '../core/to-form';
import { useFormModel } from './use-form-model';

/**
 * Get Form instance. It should be used in a child component of <Form />
 */
export function useForm(): Form {
  const formModel = useFormModel();
  return toForm(formModel);
}
