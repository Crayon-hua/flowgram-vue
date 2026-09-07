<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider } from '@flowgram-vue/fixed-layout-editor';
import '@flowgram-vue/fixed-layout-editor/index.css';

import { useEditorProps } from './composables/use-editor-props';
import FlowSelect from './components/flow-select.vue';
import Minimap from './components/minimap.vue';
import NodeAddPanel from './components/node-add-panel.vue';
import Tools from './components/tools.vue';

const editorProps = useEditorProps();
</script>

<template>
  <FixedLayoutEditorProvider v-bind="editorProps">
    <div class="demo-fixed-container">
      <div class="demo-fixed-layout">
        <NodeAddPanel />
        <EditorRenderer class="demo-fixed-editor" />
      </div>
    </div>
    <Tools />
    <FlowSelect />
    <Minimap />
  </FixedLayoutEditorProvider>
</template>
