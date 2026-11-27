# @uilo/cli-skeleton — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。

## 定位

- 骨架屏生成命令行：用 Playwright 打开真实页面，把目标容器抽象为 `<USkeleton :shapes>` 可用的形状。
- 只依赖 Playwright 与 Node，不依赖 UI 组件包。

## 使用

```bash
uilo-skeleton --url http://localhost:5173/page --selector '.page' --out skeleton.json
uilo-skeleton --url http://localhost:5173/page --selector '.page' --format vue --out PageSkeleton.vue
```

## 强制

- 只连接自己启动的本地/预览实例，不操作用户正在使用的客户端。
- 启动参数禁止风控或降级项（`--no-sandbox`、`--disable-web-security` 等）。
- 形状坐标相对目标容器；圆形只用于近似正方形元素，胶囊形保留矩形并裁剪圆角。
- 测试必须真实渲染，不能只测纯函数。

## 规则加载（必读）

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）。

<!-- RULES-INDEX:BEGIN -->

## 规则索引（必读，常驻）

- 新会话：先 `uilo-rules validate`，再 `uilo-rules index --check`；索引不一致时 `uilo-rules index --write`，再按本区块读取。
- 路径：`docs/agents/<id>.md`（id 即相对路径）；结束前 `uilo-rules ensure`。
- 独立克隆：`git clone --recurse-submodules`；规则以本仓 `docs/agents/` 为准。

### 始终必读

- core/代码规范 — 在写代码、配置 lint 或提交前检查时使用。
- core/架构与仓库 — 在改包结构、子仓边界或规则挂载方式时使用。
- core/规则体系 — 在新会话开始、规则冲突或修改规则时使用。

### 按改动面必读（命中后再读）

- core/函数拆分规范 — 在拆分函数/组件或评审实现结构时使用。
- core/版本与兼容 — 在改 API 版本、弃用或兼容策略时使用。
- release/发布与更新 — 在改发布、更新、补丁、回滚或清单时使用。
- release/运维与发布 — 在改部署、CI、监控、备份或流量预算时使用。
- testing/发布前必测 — 在发布前或改发布门禁场景时使用。
- testing/测试框架 — 在新增测试、选框架或配置测试环境时使用。
- testing/测试环境与纪律 — 在运行测试、E2E 或处理测试现场时使用。

<!-- RULES-INDEX:END -->
