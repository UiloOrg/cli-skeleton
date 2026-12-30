import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  cli: {
    i18n: {
      source: 'zh-CN',
      default: 'en-US',
      locales: ['zh-CN', 'en-US'],
      dir: 'locales',
    },
  },
  docs: {
    package: {
      title: { 'zh-CN': '骨架屏生成器', 'en-US': 'Skeleton Generator' },
      summary: {
        'zh-CN':
          '从真实页面 DOM 提取可见布局形状，生成 JSON 或可直接挂载的 USkeleton Vue 骨架屏组件。',
        'en-US':
          'Extracts visible layout shapes from a real page DOM and emits JSON or a ready-to-mount USkeleton Vue skeleton component.',
      },
      whenToUse: {
        'zh-CN':
          '需要为已有页面生成与真实布局一致的加载占位，或从本地 HTML 离线生成 USkeleton 组件时使用。',
        'en-US':
          'Use to generate loading placeholders matching the real layout of an existing page, or to generate a USkeleton component offline from local HTML.',
      },
      kind: 'cli',
      name: '@uilo/cli-skeleton',
      slug: 'cli-skeleton',
      readmeApi: 'collapsible',
      siteId: 'cli',
      sitePath: 'cli/cli-skeleton',
      category: { 'zh-CN': '命令行', 'en-US': 'CLI' },
    },
  },
});
