<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider } from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <FreeLayoutEditorProvider v-bind="editorProps">
    <div class="demo-free-container">
      <div class="demo-free-layout">
        <EditorRenderer class="demo-free-editor" />
      </div>
    </div>
  </FreeLayoutEditorProvider>
</template>
