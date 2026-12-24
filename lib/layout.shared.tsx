import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    links: [
      {
        text: 'Print & Prepress',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Visual Direction',
        url: '/visual',
        active: 'nested-url',
      },
      {
        text: 'Product Photography',
        url: '/photography',
        active: 'nested-url',
      },
      {
        text: 'Games',
        url: '/games',
        active: 'nested-url',
      },
      {
        text: 'Reference',
        url: '/reference',
        active: 'nested-url',
      },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
