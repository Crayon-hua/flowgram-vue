/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Container, type interfaces } from 'inversify';
import { IJsonSchema, JsonSchemaTypeRegistryCreator } from '@flowgram-vue/json-schema';
import {
  defineComponent,
  inject,
  provide,
  type InjectionKey,
  type PropType,
} from 'vue';

import {
  getTypeDefinitionAdapter,
  type ITypeDefinitionAdapter,
  registryFormatter,
} from '../utils/registry-adapter';
import { TypeEditorRegistry } from '../types';
import { defaultTypeRegistryCreators } from '../type-registry';
import { TypeEditorRegistryManager } from '../services/type-registry-manager';
import {
  ClipboardService,
  ShortcutsService,
  TypeEditorOperationService,
  TypeEditorService,
} from '../services';

export type TypeRegistryCreatorsAdapter<TypeSchema extends Partial<IJsonSchema>> = (
  param: Parameters<JsonSchemaTypeRegistryCreator<TypeSchema, TypeEditorRegistry<TypeSchema>>>[0] &
    ITypeDefinitionAdapter<TypeSchema>
) => ReturnType<JsonSchemaTypeRegistryCreator<TypeSchema, TypeEditorRegistry<TypeSchema>>>;

export const TypeEditorContext = {
  typeRegistryCreators: [] as TypeRegistryCreatorsAdapter<IJsonSchema>[],
};

interface Context {
  container: Container;
}

const TypeContextKey: InjectionKey<Context> = Symbol('TypeEditorContainer');

export function useService<T>(identifier: interfaces.ServiceIdentifier<T>): T {
  const ctx = inject(TypeContextKey);
  if (!ctx) {
    throw new Error('useService() must be used inside TypeEditorProvider');
  }
  return ctx.container.get(identifier) as T;
}

export const TypeEditorProvider = defineComponent({
  name: 'TypeEditorProvider',
  props: {
    typeRegistryCreators: {
      type: Array as PropType<TypeRegistryCreatorsAdapter<IJsonSchema>[]>,
      default: () => [],
    },
    onInit: {
      type: Function as PropType<() => void>,
    },
  },
  setup(props, { slots }) {
    const container = new Container();
    container.bind(TypeEditorService).toSelf().inSingletonScope();
    container.bind(TypeEditorOperationService).toSelf().inSingletonScope();
    container.bind(TypeEditorRegistryManager).toSelf().inSingletonScope();
    container.bind(ShortcutsService).toSelf().inSingletonScope();
    container.bind(ClipboardService).toSelf().inSingletonScope();

    provide(TypeContextKey, { container });

    const typeManager = container.get<TypeEditorRegistryManager<IJsonSchema>>(
      TypeEditorRegistryManager
    );

    defaultTypeRegistryCreators.forEach((creator) => {
      typeManager.register(
        creator as unknown as JsonSchemaTypeRegistryCreator<
          IJsonSchema,
          TypeEditorRegistry<IJsonSchema>
        >
      );
    });

    const adapter = getTypeDefinitionAdapter(typeManager);
    (props.typeRegistryCreators || []).forEach((creator) => {
      typeManager.register(creator({ typeManager, ...adapter }));
    });

    typeManager.getAllTypeRegistries().forEach((registry) => {
      const res = registryFormatter(registry, typeManager);
      typeManager.register(res);
    });

    typeManager.triggerChanges();
    props.onInit?.();

    return () => slots.default?.();
  },
});

export const useTypeDefinitionManager = <TypeSchema extends Partial<IJsonSchema>>() =>
  useService<TypeEditorRegistryManager<TypeSchema>>(TypeEditorRegistryManager);
