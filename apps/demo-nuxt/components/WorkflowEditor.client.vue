<script setup lang="ts">
import { FreeLayoutEditor } from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';
import { useEditorProps } from '../src/editor/composables/use-editor-props';

const editorProps = useEditorProps();
</script>

<template>
  <FreeLayoutEditor v-bind="editorProps" class="mastra-workflow-editor" />
</template>

<style scoped>
.mastra-workflow-editor {
  width: 100%;
  height: 100%;
}
</style>
