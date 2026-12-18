# Skeleton Generator @uilo/cli-skeleton

English | [简体中文](https://github.com/UiloOrg/cli-skeleton/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Extracts layout shapes from a live page DOM and renders a Vue skeleton component.

**When to use**：Use when you need a skeleton screen for an existing page.

- Category: CLI
- Since: 0.1.5
- Repository: [UiloOrg/cli-skeleton](https://github.com/UiloOrg/cli-skeleton)
- Documentation: [uiloorg.github.io/cli/cli/cli-skeleton](https://uiloorg.github.io/cli/cli/cli-skeleton)

## Install

```bash
pnpm add @uilo/cli-skeleton
```

## Commands

### `uilo-skeleton`

Uilo skeleton generator CLI

**Usage**: `uilo-skeleton [options]`

| Options          | Type   | Default | Description                            |
| ---------------- | ------ | ------- | -------------------------------------- |
| `-u, --url`      | string | —       | Target page URL                        |
| `-s, --selector` | string | —       | Target container CSS selector          |
| `-o, --out`      | string | —       | Output file path                       |
| `-f, --format`   | string | —       | Output format: json \| vue             |
| `-c, --content`  | string | —       | Read HTML content from a local file    |
| `-v, --viewport` | string | —       | Viewport size, e.g. 1280x800           |
| `-w, --wait`     | string | —       | Wait time in milliseconds              |
| `-e, --exclude`  | string | —       | Selectors to exclude (comma separated) |
| `-l, --lang`     | string | —       | Output language                        |

## API

### Functions

#### `generateSkeleton`

```ts
generateSkeleton(options: SkeletonOptions): Promise<SkeletonResult>
```

| Parameter | Type              | Default | Description |
| --------- | ----------------- | ------- | ----------- |
| `options` | `SkeletonOptions` | —       | —           |

**Returns**：`Promise<SkeletonResult>`

#### `renderVue`

```ts
renderVue(shapes: SkeletonShape[]): string
```

| Parameter | Type              | Default | Description |
| --------- | ----------------- | ------- | ----------- |
| `shapes`  | `SkeletonShape[]` | —       | —           |

**Returns**：`string`

#### `runCli`

```ts
runCli(argv?: string[]): Promise<void>
```

| Parameter | Type       | Default | Description |
| --------- | ---------- | ------- | ----------- |
| `argv?`   | `string[]` | —       | —           |

**Returns**：`Promise<void>`

### Variables

| Variable           | Type                                | Value | Description |
| ------------------ | ----------------------------------- | ----- | ----------- |
| `DEFAULT_VIEWPORT` | `{ width: number; height: number }` | —     | —           |

### Type definitions

#### `SkeletonShape`

| Field     | Type                           | Default | Description |
| --------- | ------------------------------ | ------- | ----------- |
| `type`    | `'rect' \| 'circle' \| 'text'` | `—`     | —           |
| `x`       | `number`                       | `—`     | —           |
| `y`       | `number`                       | `—`     | —           |
| `width`   | `number`                       | `—`     | —           |
| `height`  | `number`                       | `—`     | —           |
| `radius?` | `number`                       | `—`     | —           |
| `rows?`   | `number`                       | `—`     | —           |
| `gap?`    | `number`                       | `—`     | —           |

#### `SkeletonOptions`

| Field       | Type                                | Default | Description |
| ----------- | ----------------------------------- | ------- | ----------- |
| `url?`      | `string`                            | `—`     | —           |
| `content?`  | `string`                            | `—`     | —           |
| `selector`  | `string`                            | `—`     | —           |
| `viewport?` | `{ width: number; height: number }` | `—`     | —           |
| `wait?`     | `number`                            | `—`     | —           |
| `exclude?`  | `string[]`                          | `—`     | —           |

#### `SkeletonResult`

| Field       | Type                                | Default | Description |
| ----------- | ----------------------------------- | ------- | ----------- |
| `selector`  | `string`                            | `—`     | —           |
| `viewport`  | `{ width: number; height: number }` | `—`     | —           |
| `container` | `{ width: number; height: number }` | `—`     | —           |
| `shapes`    | `SkeletonShape[]`                   | `—`     | —           |
