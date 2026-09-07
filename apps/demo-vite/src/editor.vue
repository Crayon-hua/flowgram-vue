<script setup lang="ts">
import { EditorRenderer, FreeLayoutEditorProvider } from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';
import Minimap from './components/minimap.vue';
import NodeAddPanel from './components/node-add-panel.vue';
import Tools from './components/tools.vue';

const editorProps = useEditorProps();
</script>

<template>
  <FreeLayoutEditorProvider v-bind="editorProps">
    <div class="demo-free-container">
      <div class="demo-free-layout">
        <NodeAddPanel />
        <EditorRenderer class="demo-free-editor" />
      </div>
      <Tools />
      <Minimap />
    </div>
  </FreeLayoutEditorProvider>
</template>
