/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { Layer } from '@flowgram-vue/core';
import { domUtils } from '@flowgram-vue/utils';
import { injectable } from 'inversify';
import { h, type CSSProperties, type VNode } from 'vue';

export interface PlaygroundVueContentProps {
  className?: string;
  style?: CSSProperties;
  children?: VNode | VNode[];
}

@injectable()
export class PlaygroundContentLayer extends Layer<PlaygroundVueContentProps> {
  static type = 'PlaygroundContentLayer';

  readonly node = domUtils.createDivWithClass(
    'gedit-playground-layer gedit-playground-content-layer'
  );

  onZoom(scale: number): void {
    this.node.style.transform = `scale(${scale})`;
  }

  onReady() {
    this.node.style.left = '0px';
    this.node.style.top = '0px';
  }

  updateOptions(opts: PlaygroundVueContentProps) {
    this.options = opts;
    this.render();
  }

  render() {
    return h(
      'div',
      {
        class: this.options.className,
        style: { position: 'absolute', ...this.options.style },
      },
      this.options.children
    );
  }
}
