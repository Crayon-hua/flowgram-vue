# FlowGram Nuxt demo

Vue 3 replacement for the source `demo-nextjs` app. No Semi / Antd / Tailwind UI kit — native CSS from `src/editor/style`.

```bash
pnpm --filter @flowgram.ai/demo-nuxt dev
```

- Client editor: `components/WorkflowEditor.client.vue` (canvas needs `@flowgram.ai/free-layout-editor` from `wt-editors`)
- Server: `POST /api/runtime` (Nitro) replaces Next `app/api/runtime/route.ts`
