// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// GitHub のユーザー名（公開時に入れる）
const GH_USER = 'takumiakatsu';

export default defineConfig({
  site: `https://${GH_USER}.github.io`,
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [mdx()],
});
