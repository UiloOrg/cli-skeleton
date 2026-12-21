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
      title: {"zh-CN":"骨架屏生成器","en-US":"Skeleton Generator"},
      summary: {"zh-CN":"从真实页面 DOM 提取布局形状并生成 Vue 骨架屏组件。","en-US":"Extracts layout shapes from a live page DOM and renders a Vue skeleton component."},
      whenToUse: {"zh-CN":"需要为已有页面快速生成骨架屏时使用。","en-US":"Use when you need a skeleton screen for an existing page."},
      kind: 'cli',
      name: '@uilo/cli-skeleton',
      slug: 'cli-skeleton',
      siteId: 'cli',
      sitePath: 'cli/cli-skeleton',
      category: { 'zh-CN': '命令行', 'en-US': 'CLI' },
    },
  },
});
