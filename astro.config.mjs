// @ts-check
import { defineConfig } from "astro/config";

import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  site: 'https://www-language-krd-prod.b-cdn.net',
  trailingSlash: 'always',
  output: 'server',

  adapter: node({
    mode: 'standalone',
  }),
});