# 骨架屏生成器 @uilo/cli-skeleton

[English](https://github.com/UiloOrg/cli-skeleton/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

从真实页面 DOM 提取布局形状并生成 Vue 骨架屏组件。

**何时使用**：需要为已有页面快速生成骨架屏时使用。

- 分类：命令行
- 起始版本：0.1.5
- 仓库：[UiloOrg/cli-skeleton](https://github.com/UiloOrg/cli-skeleton)
- 文档：[uiloorg.github.io/cli/zh-CN/cli/cli-skeleton](https://uiloorg.github.io/cli/zh-CN/cli/cli-skeleton)

## 安装

```bash
pnpm add @uilo/cli-skeleton
```

## 命令

### `uilo-skeleton`

Uilo 骨架屏生成命令行

**用法**：`uilo-skeleton [options]`

| 选项             | 类型   | 默认值 | 说明                     |
| ---------------- | ------ | ------ | ------------------------ |
| `-u, --url`      | string | —      | 目标页面地址             |
| `-s, --selector` | string | —      | 目标容器 CSS 选择器      |
| `-o, --out`      | string | —      | 输出文件路径             |
| `-f, --format`   | string | —      | 输出格式 json \| vue     |
| `-c, --content`  | string | —      | 从本地 HTML 文件读取内容 |
| `-v, --viewport` | string | —      | 视口尺寸，如 1280x800    |
| `-w, --wait`     | string | —      | 等待毫秒数               |
| `-e, --exclude`  | string | —      | 排除的选择器（逗号分隔） |
| `-l, --lang`     | string | —      | 输出语言                 |

## API

### 函数

#### `generateSkeleton`

```ts
generateSkeleton(options: SkeletonOptions): Promise<SkeletonResult>
```

基于真实 DOM 生成骨架形状。

| 参数      | 类型              | 默认值 | 说明 |
| --------- | ----------------- | ------ | ---- |
| `options` | `SkeletonOptions` | —      | —    |

**返回值**：`Promise<SkeletonResult>`

#### `renderVue`

```ts
renderVue(shapes: SkeletonShape[]): string
```

输出可直接使用的 Vue SFC。

| 参数     | 类型              | 默认值 | 说明 |
| -------- | ----------------- | ------ | ---- |
| `shapes` | `SkeletonShape[]` | —      | —    |

**返回值**：`string`

#### `runCli`

```ts
runCli(argv?: string[]): Promise<void>
```

执行命令行。

| 参数    | 类型       | 默认值 | 说明 |
| ------- | ---------- | ------ | ---- |
| `argv?` | `string[]` | —      | —    |

**返回值**：`Promise<void>`

### 变量

| 变量               | 类型                                | 值  | 说明       |
| ------------------ | ----------------------------------- | --- | ---------- |
| `DEFAULT_VIEWPORT` | `{ width: number; height: number }` | —   | 默认视口。 |

### 类型定义

#### `SkeletonShape`

骨架形状。

| 字段      | 类型                           | 默认值 | 说明               |
| --------- | ------------------------------ | ------ | ------------------ |
| `type`    | `'rect' \| 'circle' \| 'text'` | `—`    | 形状类型。         |
| `x`       | `number`                       | `—`    | 相对容器的左边距。 |
| `y`       | `number`                       | `—`    | 相对容器的上边距。 |
| `width`   | `number`                       | `—`    | 宽度。             |
| `height`  | `number`                       | `—`    | 高度。             |
| `radius?` | `number`                       | `—`    | 圆角。             |
| `rows?`   | `number`                       | `—`    | 文本行数。         |
| `gap?`    | `number`                       | `—`    | 文本行间距。       |

#### `SkeletonOptions`

生成选项。

| 字段        | 类型                                | 默认值 | 说明                           |
| ----------- | ----------------------------------- | ------ | ------------------------------ |
| `url?`      | `string`                            | `—`    | 页面地址。                     |
| `content?`  | `string`                            | `—`    | 直接提供的 HTML 内容。         |
| `selector`  | `string`                            | `—`    | 目标容器选择器。               |
| `viewport?` | `{ width: number; height: number }` | `—`    | 浏览器视口。                   |
| `wait?`     | `number`                            | `—`    | 页面就绪后的等待时间（毫秒）。 |
| `exclude?`  | `string[]`                          | `—`    | 排除的选择器。                 |

#### `SkeletonResult`

生成结果。

| 字段        | 类型                                | 默认值 | 说明             |
| ----------- | ----------------------------------- | ------ | ---------------- |
| `selector`  | `string`                            | `—`    | 目标容器选择器。 |
| `viewport`  | `{ width: number; height: number }` | `—`    | 浏览器视口。     |
| `container` | `{ width: number; height: number }` | `—`    | 容器尺寸。       |
| `shapes`    | `SkeletonShape[]`                   | `—`    | 形状列表。       |
