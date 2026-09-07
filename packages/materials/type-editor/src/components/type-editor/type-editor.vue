<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed, ref } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { TypeEditorProvider } from '../../contexts';
import { typeEditorUtils } from './utils';
import { modeValueConfig } from './mode';
import TypeEditorTable from './table.vue';
import {
  ToolbarKey,
  type ToolbarConfig,
  type TypeEditorMode,
  type TypeEditorRef,
  type TypeEditorVueProps,
} from './type';

defineOptions({ name: 'TypeEditor' });

const props = defineProps<TypeEditorVueProps>();
const editor = ref<TypeEditorRef<TypeEditorMode, IJsonSchema>>();
const importVisible = ref(false);
const importText = ref('{}');

const configMap = computed(() => {
  const res = new Map<string, ToolbarConfig>();
  (props.toolbarConfig || []).forEach((tool) => {
    if (typeof tool === 'string') {
      res.set(tool, { type: tool });
    } else {
      res.set(tool.type, tool);
    }
  });
  return res;
});

const importConfig = computed(() => configMap.value.get(ToolbarKey.Import));
const showUndo = computed(() => configMap.value.has(ToolbarKey.UndoRedo));

const onInit = (inst: { current?: TypeEditorRef<TypeEditorMode, IJsonSchema> }) => {
  editor.value = inst.current;
  props.onInit?.(inst);
};

const applyImport = () => {
  const parsed = typeEditorUtils.jsonParse(importText.value);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return;
  }
  const modeConfig = modeValueConfig.find((v) => v.mode === props.mode);
  if (modeConfig && editor.value) {
    editor.value.setValue(modeConfig.commonValueToSubmitValue(parsed) as never);
  }
  importVisible.value = false;
};

defineExpose({
  getContainer: () => editor.value?.getContainer(),
  setValue: ((v) => editor.value?.setValue(v)) as TypeEditorRef<
    TypeEditorMode,
    IJsonSchema
  >['setValue'],
  getService: () => editor.value?.getService(),
  undo: () => editor.value?.undo(),
  redo: () => editor.value?.redo(),
  getValue: () => editor.value?.getValue(),
  getOperator: () => editor.value?.getOperator(),
});
</script>

<template>
  <TypeEditorProvider :type-registry-creators="props.typeRegistryCreators">
    <div class="fg-type-editor">
      <div v-if="editor && (importConfig || showUndo)" class="fg-type-toolbar">
        <button
          v-if="importConfig"
          type="button"
          class="fg-type-btn"
          :disabled="!!importConfig.disabled"
          @click="importVisible = true"
        >
          Import from JSON
        </button>
        <button v-if="showUndo" type="button" class="fg-type-btn" @click="editor.undo()">
          Undo
        </button>
        <button v-if="showUndo" type="button" class="fg-type-btn" @click="editor.redo()">
          Redo
        </button>
      </div>
      <TypeEditorTable v-bind="props" :on-init="onInit" />
      <div v-if="importVisible" class="fg-type-modal" @click.self="importVisible = false">
        <div class="fg-type-modal-card">
          <h3>Import from JSON</h3>
          <textarea v-model="importText" class="fg-type-textarea" rows="12" />
          <div class="fg-type-toolbar" style="margin-top: 12px">
            <button type="button" class="fg-type-btn" @click="importVisible = false">Cancel</button>
            <button type="button" class="fg-type-btn" @click="applyImport">Import</button>
          </div>
        </div>
      </div>
    </div>
  </TypeEditorProvider>
</template>
