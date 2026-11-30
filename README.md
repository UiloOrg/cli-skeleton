# @uilo/cli-skeleton

Uilo 骨架屏生成命令行：用 Playwright 打开真实页面，把目标容器抽象为 `@uilo/kit-skeleton` 可用的形状。

仓库：[UiloOrg/cli-skeleton](https://github.com/UiloOrg/cli-skeleton)。CLI 文档站上线后，此链接会替换为骨架屏插件站点。

## 安装

```bash
pnpm add -D @uilo/cli-skeleton
```

## 使用

```bash
# 输出 JSON
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --out skeleton.json

# 输出 Vue SFC
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --format vue --out PageSkeleton.vue
```

## 参数

- `--url`：页面地址；`--content`：直接读取 HTML 文件。
- `--selector`：目标容器选择器，必填。
- `--viewport`：视口尺寸，默认 `1280x800`。
- `--wait`：页面就绪后的等待时间，默认 `300` 毫秒。
- `--exclude`：排除的选择器，逗号分隔。
- `--format`：`json` 或 `vue`。
- `--out`：写入文件；不传则输出到 stdout。

页面上可用 `[data-skeleton-ignore]` 标记不参与生成的元素。
