# Free-layout E2E

Playwright 套件，对着 Vue `demo-free-layout-simple`（`:5174`）跑。覆盖画布渲染、Start/End/Condition 预览、从侧栏拖入 Condition、拖拽已有节点。选择器已改成 Vue 原生 DOM。

Playground（`:5200`）没有侧栏加节点，本套件以 simple demo 为准。

## 怎么跑

在仓库根目录：

```bash
pnpm install
pnpm --filter @flowgram-vue/e2e-free-layout exec playwright install chromium
pnpm --filter @flowgram-vue/e2e-free-layout e2e:test
```

若 `:5174` 已被占用，可指定端口：

```bash
# PowerShell
$env:E2E_PORT='4174'; pnpm --filter @flowgram-vue/e2e-free-layout e2e:test
```

调试 / 更新截图：

```bash
pnpm --filter @flowgram-vue/e2e-free-layout e2e:debug
pnpm --filter @flowgram-vue/e2e-free-layout e2e:update-screenshot
```
