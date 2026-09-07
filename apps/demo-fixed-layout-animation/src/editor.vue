<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider } from '@flowgram-vue/fixed-layout-editor';
import '@flowgram-vue/fixed-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <FixedLayoutEditorProvider v-bind="editorProps">
    <EditorRenderer />
  </FixedLayoutEditorProvider>
</template>

<style>
html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
}
</style>
