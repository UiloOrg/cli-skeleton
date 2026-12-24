import { readFile, writeFile } from 'node:fs/promises';

import { Command } from 'commander';
import { chromium } from 'playwright';

import { createSkeletonCli } from './i18n.mjs';

export const DEFAULT_VIEWPORT = { width: 1280, height: 800 };

/**
 * 基于真实 DOM 生成骨架形状。
 * 坐标相对目标容器，输出可直接传给 `<USkeleton :shapes="...">`。
 */
export const generateSkeleton = async (options) => {
  const { url, content, selector, viewport = DEFAULT_VIEWPORT, wait = 300, exclude = [] } = options;
  if (!selector) throw new Error('Missing selector');
  if (!url && !content) throw new Error('url or content is required');

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport });
    page.setDefaultTimeout(30000);
    if (content) {
      await page.setContent(content, { waitUntil: 'load' });
    } else {
      await page.goto(url, { waitUntil: 'domcontentloaded' });
    }
    await page.waitForSelector(selector, { state: 'visible', timeout: 30000 });
    if (wait > 0) await page.waitForTimeout(wait);

    const result = await page.evaluate(
      ({ target, excluded }) => {
        const container = document.querySelector(target);
        if (!container) return { error: `未找到容器：${target}` };

        const ignored = excluded.map((item) => item.trim()).filter(Boolean);
        const isSkipped = (element) => {
          if (element === container) return false;
          if (element.matches('[data-skeleton-ignore]')) return true;
          if (ignored.some((rule) => element.matches(rule))) return true;
          return Boolean(element.closest('[data-skeleton-ignore]'));
        };
        const isVisible = (element) => {
          const rect = element.getBoundingClientRect();
          if (rect.width < 1 || rect.height < 1) return false;
          const style = getComputedStyle(element);
          return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
        };
        const hasVisibleChild = (element) =>
          [...element.children].some((child) => isVisible(child));

        const rounds = (value) => Math.round(value * 100) / 100;
        const containerRect = container.getBoundingClientRect();
        const shapes = [];

        const pushShape = (element, rect) => {
          if (rect.width < 1 || rect.height < 1) return;
          const style = getComputedStyle(element);
          const tag = element.tagName.toLowerCase();
          const radiusRaw = parseFloat(style.borderTopLeftRadius) || 0;
          const radiusPercent = style.borderTopLeftRadius.includes('%');
          const shortSide = Math.min(rect.width, rect.height);
          const radius = rounds(Math.min(radiusRaw, shortSide / 2));
          const square = Math.abs(rect.width - rect.height) <= 1;
          const circle =
            square && (radiusPercent ? radiusRaw >= 45 : radiusRaw >= shortSide / 2 - 1);
          const base = {
            x: rounds(rect.left - containerRect.left),
            y: rounds(rect.top - containerRect.top),
            width: rounds(rect.width),
            height: rounds(rect.height),
          };
          if (circle) {
            shapes.push({ type: 'circle', ...base });
            return;
          }
          const media = ['img', 'svg', 'canvas', 'video', 'button', 'input', 'textarea', 'select'];
          if (media.includes(tag)) {
            shapes.push({ type: 'rect', ...base, radius });
            return;
          }
          const text = (element.textContent ?? '').trim();
          if (!text) return;
          const fontSize = parseFloat(style.fontSize) || 13;
          const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.5;
          const rows = Math.max(1, Math.round(rect.height / lineHeight));
          if (rows <= 1) {
            shapes.push({ type: 'text', ...base, radius });
            return;
          }
          shapes.push({
            type: 'text',
            ...base,
            rows,
            gap: rounds(Math.max(0, lineHeight - fontSize)),
          });
        };

        const walk = (element) => {
          for (const child of element.children) {
            if (isSkipped(child) || !isVisible(child)) continue;
            const tag = child.tagName.toLowerCase();
            if (['script', 'style', 'template', 'noscript', 'link', 'meta'].includes(tag)) {
              continue;
            }
            if (hasVisibleChild(child)) {
              walk(child);
              continue;
            }
            pushShape(child, child.getBoundingClientRect());
          }
        };

        walk(container);

        if (!shapes.length) {
          const text = (container.textContent ?? '').trim();
          if (text) pushShape(container, containerRect);
        }

        shapes.sort((a, b) => a.y - b.y || a.x - b.x);
        return {
          container: { width: rounds(containerRect.width), height: rounds(containerRect.height) },
          shapes,
        };
      },
      { target: selector, excluded: exclude },
    );

    if (result.error) throw new Error(result.error);
    return { selector, viewport, ...result };
  } finally {
    await browser.close();
  }
};

export const renderVue = (shapes) =>
  `<script setup lang="ts">
import { USkeleton, type SkeletonShape } from '@uilo/kit-skeleton';

const shapes: SkeletonShape[] = ${JSON.stringify(shapes, null, 2)};
</script>

<template>
  <USkeleton :shapes="shapes" />
</template>
`;

export const runCli = async (argv = process.argv.slice(2)) => {
  const { i18n, reporter } = createSkeletonCli(argv);
  const t = (key, params) => i18n.format(key, params);
  const program = new Command();
  program
    .name('uilo-skeleton')
    .description(t('cli.skeleton.help.description'))
    .option('-u, --url <url>', t('cli.skeleton.help.url'))
    .option('-s, --selector <css>', t('cli.skeleton.help.selector'))
    .option('-o, --out <file>', t('cli.skeleton.help.out'))
    .option('-f, --format <format>', t('cli.skeleton.help.format'), 'json')
    .option('-c, --content <file>', t('cli.skeleton.help.content'))
    .option('-v, --viewport <size>', t('cli.skeleton.help.viewport'), '1280x800')
    .option('-w, --wait <ms>', t('cli.skeleton.help.wait'), '300')
    .option('-e, --exclude <list>', t('cli.skeleton.help.exclude'))
    .option('-l, --lang <locale>', t('cli.skeleton.help.lang'), 'en-US');
  program.parse(argv, { from: 'user' });
  const args = program.opts();
  if (!args.selector) {
    console.error(t('cli.skeleton.usage'));
    process.exitCode = 1;
    return;
  }
  const viewport = String(args.viewport ?? '1280x800')
    .split('x')
    .map((value) => Number(value));
  const content = args.content ? await readFile(String(args.content), 'utf8') : undefined;
  const result = await generateSkeleton({
    url: args.url ? String(args.url) : undefined,
    content,
    selector: String(args.selector),
    viewport: {
      width: viewport[0] || DEFAULT_VIEWPORT.width,
      height: viewport[1] || DEFAULT_VIEWPORT.height,
    },
    wait: Number(args.wait ?? 300),
    exclude: args.exclude ? String(args.exclude).split(',') : [],
  });
  const output = args.format === 'vue' ? renderVue(result.shapes) : JSON.stringify(result, null, 2);
  if (args.out) {
    await writeFile(String(args.out), output, 'utf8');
    reporter.info('cli.skeleton.written', { out: args.out, count: result.shapes.length });
    return;
  }
  console.log(output);
};
