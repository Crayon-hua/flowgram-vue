/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 *
 * Re-export json-schema public types/runtime without `container-module.ts`.
 * That file currently fails `tsc` (inversify `bind().to()` variance) in
 * `@flowgram-vue/json-schema`; importing the package barrel would fail this
 * package's ts-check. Consumers that need `jsonSchemaContainerModule` should
 * import it from `@flowgram-vue/json-schema` directly after that package is fixed.
 */

export * from '../../../variable-engine/json-schema/src/json-schema';
export * from '../../../variable-engine/json-schema/src/base';
export {
  useTypeManager,
  TypePresetProvider,
  TypePresetKey,
} from '../../../variable-engine/json-schema/src/composables/use-type-manager';
