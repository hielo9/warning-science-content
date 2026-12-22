// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Default configured for GitHub Pages preview at https://hielo9.github.io/warning-science-content/
// When pointing warningsciencecontent.com to GitHub Pages, set site to
// 'https://warningsciencecontent.com' and base to '/' (or set SITE_URL / BASE_PATH env vars).
const site = process.env.SITE_URL || 'https://hielo9.github.io';
const base = process.env.BASE_PATH || '/warning-science-content';

export default defineConfig({
  site,
  base,
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
});
