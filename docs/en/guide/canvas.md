# Canvas

The canvas engine draws the node-edge graph and handles zoom, pan, selection, and Layer refresh.

## Architecture

- **Playground** — host for viewport, interaction, commands
- **Layer** — observable render surface. `render()` returns a Vue component or VNode mounted on `layer.node`
- **Document** — node/edge entities and JSON
- **inversify** — plugin and service injection. Do not replace this with provide/inject

Vue weld:

- `Layer.render()` returns `Component | VNode | null`
- `playground.toVueComponent()` is the mount entry
- composables: `usePlayground`, `useService`, `useEntities`

## Free vs fixed

| | Free | Fixed |
| --- | --- | --- |
| Position | User drag | Computed from structure |
| Edges | Ports | Structural, often auto |
| Plugins | snap, lines, minimap, auto-layout | drag, history, adder materials |

## Do not

- Do not add `@vue-flow/*` or rewrite the document as a `nodes[]` / `edges[]` store.
- Do not use Antd / Semi / Element as canvas widgets.
