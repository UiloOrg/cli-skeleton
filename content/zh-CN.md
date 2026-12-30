`@uilo/cli-skeleton` 是面向已有页面的骨架屏生成器：用 Playwright 打开真实页面，遍历目标容器中可见的叶子 DOM 节点，把它们的布局抽象为相对容器坐标的形状，输出 JSON 或可直接使用的 Vue 骨架屏组件。

## 解决什么问题

它解决的是「页面已经存在，但手写骨架屏难以跟随真实布局」的问题：手写占位容易与真实页面脱节，截图方案体积大且不随主题/尺寸变化，而直接从真实 DOM 提取几何形状可以得到与实际页面一致的占位布局。生成结果是数据（形状列表），渲染由 `@uilo/kit-skeleton` 的 `USkeleton` 完成，不把业务组件逻辑耦合进生成器。

## 何时使用与定位

- **适合**：已有可访问的本地/预览页面，需要为页面或页面区域快速生成与真实布局一致的加载占位；希望产物是 JSON 或 Vue SFC，并交给 `@uilo/kit-skeleton` 渲染时。
- **不适合**：只想要按钮、表单内部的加载态（直接使用 `USkeleton` 组件即可）；需要像素级截图占位、跨框架直接生成本项目以外的统一组件，或页面没有可运行 DOM、只存在静态源码时。

| 方式                  | 布局来源             | 与真实页面的一致性                 | 适用场景                    |
| --------------------- | -------------------- | ---------------------------------- | --------------------------- |
| 本工具（DOM 提取）    | 真实页面可见叶子节点 | 随当前页面 DOM 与视口变化          | 已有页面的首屏/区域加载占位 |
| 手写 `USkeleton` 形状 | 人工估算             | 容易随页面改版失真                 | 简单、固定的小组件加载态    |
| 页面截图/图片占位     | 图片                 | 像素一致但体积大、主题和尺寸适配差 | 图片预览或过渡动画场景      |

## 核心优势

- **从真实 DOM 提取**：不是猜测布局，节点坐标、尺寸、文本行数、圆角与圆形均由浏览器中的实际渲染结果得出。
- **形状语义清晰**：输出 `circle` / `rect` / `text` 三类形状；文本根据行高与高度推导 `rows` 与 `gap`，胶囊按钮保留矩形并裁剪正确圆角。
- **可排除无关内容**：`--exclude` 命中元素、`data-skeleton-ignore` 标记元素及其子树会被跳过；不可见元素不会进入结果。
- **两种产物**：`--format json` 输出形状数据，`--format vue` 生成带 `@uilo/kit-skeleton` 导入的 SFC；坐标始终相对目标容器，便于直接摆放。
- **本地可控**：只连接传入的本地页面地址或本地 HTML 内容，使用无头 Chromium；不接管用户正在使用的浏览器或客户端。

## 工作原理

1. 启动无头 Chromium，按 `--viewport` 创建页面并打开 `--url`，或用 `--content` 设置本地 HTML。
2. 等待 `--selector` 可见，再等待 `--wait` 毫秒，让页面完成布局和字体/数据渲染。
3. 在浏览器内从目标容器向下遍历：
   - 跳过不可见节点、脚本/样式/模板节点，以及被 `--exclude` 或 `data-skeleton-ignore` 排除的节点；
   - 有可见子节点的容器继续向下，叶子节点生成形状；
   - 近似正方形且圆角足够大的节点输出 `circle`，其余输出 `rect` / `text`；
   - 文本节点按行高计算 `rows` 与 `gap`。
4. 按 `y`、`x` 排序形状，返回容器尺寸、视口与形状列表；`renderVue` 负责生成可选的 Vue SFC。

坐标是相对目标容器的布局几何，不是像素级样式复制；页面结构和视口变化后应重新生成。

## 快速开始

```bash
pnpm add -D @uilo/cli-skeleton
```

需要为页面生成 `USkeleton` 时，确保渲染项目已安装 [`@uilo/kit-skeleton`](https://uiloorg.github.io/kit/zh-CN/components/skeleton)。

### 从本地页面生成

```bash
# 生成 JSON 形状数据
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --out skeleton.json

# 直接生成 Vue 骨架屏组件
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --format vue --out PageSkeleton.vue
```

### 从本地 HTML 生成

```html
<!-- page.html -->
<div id="card" style="width: 320px; padding: 16px">
  <div style="width: 48px; height: 48px; border-radius: 50%"></div>
  <h3 style="font-size: 16px; line-height: 24px">Card title</h3>
  <p style="font-size: 14px; line-height: 20px">
    A short description that wraps to multiple lines.
  </p>
  <button style="width: 120px; height: 32px; border-radius: 6px">Action</button>
</div>
```

```bash
pnpm exec uilo-skeleton --content page.html --selector '#card' --format vue --out CardSkeleton.vue
```

生成的 `CardSkeleton.vue` 引入 `@uilo/kit-skeleton` 的 `USkeleton` 与 `SkeletonShape` 类型，把形状数组传入 `:shapes`，可在页面加载阶段直接挂载。

### 编程 API

```js
import { generateSkeleton, renderVue } from '@uilo/cli-skeleton';

const result = await generateSkeleton({
  url: 'http://localhost:6069/page',
  selector: '.page',
  viewport: { width: 1280, height: 800 },
});

const component = renderVue(result.shapes);
```

- `generateSkeleton` 返回 `{ selector, viewport, container, shapes }`。
- `renderVue` 只依赖形状数组，适合配合 `--format json` 的产物或在服务端缓存形状后复用。
- 命令行入口 `runCli` 适合在脚本或发布前检查中直接调用。

## 选项与约定

| 选项                       | 说明                                | 默认值     |
| -------------------------- | ----------------------------------- | ---------- |
| `-u, --url <url>`          | 目标页面地址，与 `--content` 二选一 | —          |
| `-c, --content <file>`     | 从本地 HTML 文件读取内容            | —          |
| `-s, --selector <css>`     | 目标容器 CSS 选择器，必填           | —          |
| `-o, --out <file>`         | 写入文件；省略时把结果打印到 stdout | —          |
| `-f, --format <json\|vue>` | 输出格式                            | `json`     |
| `-v, --viewport <WxH>`     | 浏览器视口                          | `1280x800` |
| `-w, --wait <ms>`          | 目标容器可见后的额外等待时间        | `300`      |
| `-e, --exclude <list>`     | 排除的选择器列表，逗号分隔          | —          |
| `-l, --lang <locale>`      | CLI 输出语言（`en-US` / `zh-CN`）   | `en-US`    |

- 使用 `data-skeleton-ignore` 属性可以直接在页面中标记不参与骨架的装饰元素或广告位，无需重复维护选择器。
- 目标选择器需要匹配到可见元素；超时、缺少选择器、缺少 `url` / `content` 会直接失败。
- 若只想在 `USkeleton` 中手写简单占位，不必使用本工具；本工具面向已有页面的整体布局占位。
- 生成的 Vue 文件只包含骨架数据与 `USkeleton` 用法，不包含业务数据、路由或状态逻辑。
