<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { useCurrentEntity } from '@flowgram-vue/free-layout-core';
import { useService } from '@flowgram-vue/core';
import { BackgroundConfig, type BackgroundLayerOptions } from '@flowgram-vue/background-plugin';

const node = useCurrentEntity();

let backgroundConfig: BackgroundLayerOptions = {};
try {
  backgroundConfig = useService<BackgroundLayerOptions>(BackgroundConfig);
} catch {
  // 如果 BackgroundConfig 没有注册，使用默认配置
}

const gridSize = backgroundConfig.gridSize ?? 20;
const dotSize = backgroundConfig.dotSize ?? 1;
const dotColor = backgroundConfig.dotColor ?? '#eceeef';
const dotOpacity = backgroundConfig.dotOpacity ?? 0.5;
const backgroundColor = backgroundConfig.backgroundColor ?? '#f2f3f5';
const dotFillColor =
  backgroundConfig.dotFillColor === dotColor ? '' : backgroundConfig.dotFillColor;

const patternId = `sub-canvas-dot-pattern-${node.id}`;
</script>

<template>
  <div
    class="sub-canvas-background"
    data-flow-editor-selectable="true"
    :style="{ backgroundColor }"
  >
    <svg width="100%" height="100%">
      <pattern :id="patternId" :width="gridSize" :height="gridSize" patternUnits="userSpaceOnUse">
        <circle
          :cx="dotSize"
          :cy="dotSize"
          :r="dotSize"
          :stroke="dotColor"
          :fill="dotFillColor"
          :fill-opacity="dotOpacity"
        />
      </pattern>
      <rect
        width="100%"
        height="100%"
        :fill="`url(#${patternId})`"
        :data-node-panel-container="node.id"
      />
    </svg>
  </div>
</template>

<style scoped>
.sub-canvas-background {
  width: 100%;
  height: 100%;
  inset: 56px 18px 18px;
}
</style>
