/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<object, object, unknown>;
  export default component;
}

declare module '*.jpg';
declare module '*.png';
declare module '*.svg';
declare module '*.less';
declare module '*.module.less';
