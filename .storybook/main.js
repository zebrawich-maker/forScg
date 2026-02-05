// .storybook/main.js
import { StorybookConfig } from '@storybook/react-vite';

const config = /** @type {StorybookConfig} */ ({
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
});

export default config;
