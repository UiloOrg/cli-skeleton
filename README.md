# Skeleton Generator @uilo/cli-skeleton

English | [简体中文](https://github.com/UiloOrg/cli-skeleton/blob/main/README.zh-CN.md)

Extracts visible layout shapes from a real page DOM and emits JSON or a ready-to-mount USkeleton Vue skeleton component.

**When to use**：Use to generate loading placeholders matching the real layout of an existing page, or to generate a USkeleton component offline from local HTML.

- Category: CLI
- Since: 0.1.5
- Repository: [UiloOrg/cli-skeleton](https://github.com/UiloOrg/cli-skeleton)
- Documentation: [uiloorg.github.io/cli/cli/cli-skeleton](https://uiloorg.github.io/cli/cli/cli-skeleton)

## Install

```bash
pnpm add @uilo/cli-skeleton
```

## What problem it solves

It solves the problem of "the page already exists, but a hand-written skeleton drifts away from its layout": hand-written placeholders get stale as pages evolve, screenshot placeholders are heavy and do not adapt to theme or size, while extracting geometry from the real DOM gives a placeholder layout that follows the page. The output is data (a shape list); rendering is handled by `@uilo/kit-skeleton`'s `USkeleton`, so generator logic is not coupled into app business components.

## When to use and where it fits

- **Use it** when you have a reachable local/preview page and need a loading placeholder that matches the real layout for a page or page region, and want JSON or a Vue SFC rendered by `@uilo/kit-skeleton`.
- **Not for** loading states inside a button or form control (use `USkeleton` directly), pixel-perfect screenshot placeholders, generating unified components for frameworks other than Vue, or source-only pages without a rendered DOM.

| Approach                        | Layout source                       | Consistency with the live page      | Good for                                      |
| ------------------------------- | ----------------------------------- | ----------------------------------- | --------------------------------------------- |
| This tool (DOM extraction)      | Visible leaf nodes of the real page | Tracks current DOM and viewport     | Page or region placeholders on existing pages |
| Hand-written `USkeleton` shapes | Manual estimation                   | Drifts when the page changes        | Small, fixed loading states                   |
| Screenshot/image placeholder    | Image                               | Pixel-identical but heavy and rigid | Image previews or transition artwork          |

## Core advantages

- **Extracted from the real DOM**: coordinates, sizes, text rows, radii and circles come from actual browser rendering instead of guesses.
- **Explicit shape semantics**: outputs `circle` / `rect` / `text` shapes; text derives `rows` and `gap` from line height and height, while pill buttons stay `rect` with a clipped radius.
- **Ignore what does not matter**: elements matching `--exclude`, elements marked with `data-skeleton-ignore`, and their subtrees are skipped; invisible elements are excluded.
- **Two outputs**: `--format json` emits shape data and `--format vue` emits an SFC importing `@uilo/kit-skeleton`; coordinates are always relative to the target container.
- **Local and bounded**: only connects to the local page URL or local HTML content, runs headless Chromium, and never takes over a browser or client in use by the user.

## How it works

1. Launch headless Chromium, create a page with `--viewport`, and open `--url` or set local HTML with `--content`.
2. Wait for `--selector` to become visible, then wait `--wait` milliseconds for layout, fonts and data to settle.
3. Inside the browser, walk down from the target container:
   - skip invisible nodes, script/style/template nodes, and nodes excluded by `--exclude` or `data-skeleton-ignore`;
   - keep descending through containers with visible children and emit shapes for leaves;
   - near-square nodes with a large enough radius become `circle`; everything else becomes `rect` or `text`;
   - text nodes compute `rows` and `gap` from line height.
4. Sort shapes by `y` then `x` and return container size, viewport and shapes; `renderVue` produces the optional Vue SFC.

Coordinates describe layout geometry relative to the target container, not pixel-perfect styles; regenerate after page structure or viewport changes.

## Quick start

```bash
pnpm add -D @uilo/cli-skeleton
```

To render the result with `USkeleton`, make sure the target app has [`@uilo/kit-skeleton`](https://uiloorg.github.io/kit/components/skeleton) installed.

### From a local page

```bash
# Emit JSON shape data
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --out skeleton.json

# Emit a Vue skeleton component directly
pnpm exec uilo-skeleton --url http://localhost:6069/page --selector '.page' --format vue --out PageSkeleton.vue
```

### From local HTML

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

The generated `CardSkeleton.vue` imports `USkeleton` and the `SkeletonShape` type from `@uilo/kit-skeleton`, then passes the shapes array through `:shapes` so it can be mounted during page loading.

### Programmatic API

```js
import { generateSkeleton, renderVue } from '@uilo/cli-skeleton';

const result = await generateSkeleton({
  url: 'http://localhost:6069/page',
  selector: '.page',
  viewport: { width: 1280, height: 800 },
});

const component = renderVue(result.shapes);
```

- `generateSkeleton` returns `{ selector, viewport, container, shapes }`.
- `renderVue` only depends on the shapes array, so JSON output from `--format json` can be cached and rendered later.
- The command-line entry `runCli` can be called directly from scripts or pre-release checks.

## Options and conventions

| Option                     | Description                                     | Default    |
| -------------------------- | ----------------------------------------------- | ---------- |
| `-u, --url <url>`          | Target page URL; use either this or `--content` | —          |
| `-c, --content <file>`     | Read HTML content from a local file             | —          |
| `-s, --selector <css>`     | Target container CSS selector (required)        | —          |
| `-o, --out <file>`         | Write to a file; prints to stdout when omitted  | —          |
| `-f, --format <json\|vue>` | Output format                                   | `json`     |
| `-v, --viewport <WxH>`     | Browser viewport                                | `1280x800` |
| `-w, --wait <ms>`          | Extra wait after the target becomes visible     | `300`      |
| `-e, --exclude <list>`     | Comma-separated selectors to exclude            | —          |
| `-l, --lang <locale>`      | CLI output language (`en-US` / `zh-CN`)         | `en-US`    |

- Mark decorative elements or ad slots with `data-skeleton-ignore` to skip them without maintaining a separate selector list.
- The selector must match a visible element; missing selectors, missing `url` / `content`, or timeouts fail immediately.
- For small manual placeholders inside `USkeleton`, skip this tool; it targets page-level layout placeholders for existing pages.
- Generated Vue files contain only skeleton data and `USkeleton` usage, with no app state, routing or business logic.

## Commands

### `uilo-skeleton`

Uilo skeleton generator CLI

**Usage**: `uilo-skeleton [options]`

| Options          | Type   | Default    | Description                            |
| ---------------- | ------ | ---------- | -------------------------------------- |
| `-u, --url`      | string | —          | Target page URL                        |
| `-s, --selector` | string | —          | Target container CSS selector          |
| `-o, --out`      | string | —          | Output file path                       |
| `-f, --format`   | string | `json`     | Output format: json \| vue             |
| `-c, --content`  | string | —          | Read HTML content from a local file    |
| `-v, --viewport` | string | `1280x800` | Viewport size, e.g. 1280x800           |
| `-w, --wait`     | string | `300`      | Wait time in milliseconds              |
| `-e, --exclude`  | string | —          | Selectors to exclude (comma separated) |
| `-l, --lang`     | string | `en-US`    | Output language                        |

<details>
<summary>API reference (expand)</summary>

## API

### Functions

#### `generateSkeleton`

```ts
generateSkeleton(options: SkeletonOptions): Promise<SkeletonResult>
```

Generate skeleton shapes from a real DOM. Coordinates are relative to the target container and can be passed directly to `<USkeleton :shapes="...">`.

| Parameter | Type              | Default | Description |
| --------- | ----------------- | ------- | ----------- |
| `options` | `SkeletonOptions` | —       | —           |

**Returns**：`Promise<SkeletonResult>`

#### `renderVue`

```ts
renderVue(shapes: SkeletonShape[]): string
```

Emit a ready-to-use Vue SFC. The generated component imports `USkeleton` and `SkeletonShape` from `@uilo/kit-skeleton`.

| Parameter | Type              | Default | Description |
| --------- | ----------------- | ------- | ----------- |
| `shapes`  | `SkeletonShape[]` | —       | —           |

**Returns**：`string`

#### `runCli`

```ts
runCli(argv?: string[]): Promise<void>
```

Run the command-line entry point.

| Parameter | Type       | Default | Description |
| --------- | ---------- | ------- | ----------- |
| `argv?`   | `string[]` | —       | —           |

**Returns**：`Promise<void>`

### Variables

| Variable           | Type                                | Value | Description       |
| ------------------ | ----------------------------------- | ----- | ----------------- |
| `DEFAULT_VIEWPORT` | `{ width: number; height: number }` | —     | Default viewport. |

### Type definitions

#### `SkeletonShape`

Skeleton shape.

| Field     | Type                           | Default | Description                                   |
| --------- | ------------------------------ | ------- | --------------------------------------------- |
| `type`    | `'rect' \| 'circle' \| 'text'` | `—`     | Shape kind.                                   |
| `x`       | `number`                       | `—`     | Left offset relative to the target container. |
| `y`       | `number`                       | `—`     | Top offset relative to the target container.  |
| `width`   | `number`                       | `—`     | Width.                                        |
| `height`  | `number`                       | `—`     | Height.                                       |
| `radius?` | `number`                       | `—`     | Corner radius.                                |
| `rows?`   | `number`                       | `—`     | Number of text rows.                          |
| `gap?`    | `number`                       | `—`     | Gap between text rows.                        |

#### `SkeletonOptions`

Generation options.

| Field       | Type                                | Default | Description                                                          |
| ----------- | ----------------------------------- | ------- | -------------------------------------------------------------------- |
| `url?`      | `string`                            | `—`     | Page URL; provide either this or `content`.                          |
| `content?`  | `string`                            | `—`     | Raw HTML content supplied directly.                                  |
| `selector`  | `string`                            | `—`     | Target container selector.                                           |
| `viewport?` | `{ width: number; height: number }` | `—`     | Browser viewport; defaults to 1280×800.                              |
| `wait?`     | `number`                            | `—`     | Extra wait after the page is ready in milliseconds; defaults to 300. |
| `exclude?`  | `string[]`                          | `—`     | Selectors to exclude from shape extraction.                          |

#### `SkeletonResult`

Generation result.

| Field       | Type                                | Default | Description                |
| ----------- | ----------------------------------- | ------- | -------------------------- |
| `selector`  | `string`                            | `—`     | Target container selector. |
| `viewport`  | `{ width: number; height: number }` | `—`     | Browser viewport.          |
| `container` | `{ width: number; height: number }` | `—`     | Container size.            |
| `shapes`    | `SkeletonShape[]`                   | `—`     | List of shapes.            |

</details>
