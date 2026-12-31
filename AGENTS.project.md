# @uilo/cli-skeleton — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。

## 定位

- 骨架屏生成命令行：用 Playwright 打开真实页面，把目标容器抽象为 `<USkeleton :shapes>` 可用的形状。
- 只依赖 Playwright 与 Node，不依赖 UI 组件包。

## 使用

```bash
uilo-skeleton --url http://localhost:6069/page --selector '.page' --out skeleton.json
uilo-skeleton --url http://localhost:6069/page --selector '.page' --format vue --out PageSkeleton.vue
```

## 强制

- 只连接自己启动的本地/预览实例，不操作用户正在使用的客户端。
- 启动参数禁止风控或降级项（`--no-sandbox`、`--disable-web-security` 等）。
- 形状坐标相对目标容器；圆形只用于近似正方形元素，胶囊形保留矩形并裁剪圆角。
- 测试必须真实渲染，不能只测纯函数。

## 规则加载（必读）

- `docs/agents/core/document-system.md`（必读：规则分层、读取顺序、归属判定）。
