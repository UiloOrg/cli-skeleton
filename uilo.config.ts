import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'cli',
      name: '@uilo/cli-skeleton',
      slug: 'cli-skeleton',
      siteId: 'cli',
      sitePath: 'cli/cli-skeleton',
      category: {"zh-CN":"命令行","en-US":"CLI"},
    },
  },
});
