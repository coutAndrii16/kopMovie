import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  stories: ['../src/ui/**/*.stories.@(ts|tsx)'],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite"
});