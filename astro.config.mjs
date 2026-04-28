import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://solanum.design',
  integrations: [
    tailwind(),
    mdx(),
  ],
});
