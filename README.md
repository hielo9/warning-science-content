# Warning: Science Content

Minimalist static science blog built with [Astro](https://astro.build), Markdown/MDX, and build-time KaTeX math, deployed automatically to GitHub Pages.

The original 2010–2020 WordPress archive remains untouched at [blog.warningsciencecontent.com](https://blog.warningsciencecontent.com).

## Writing a New Post

1. Add a `.md` or `.mdx` file under `src/content/posts/`.
2. Drop photos, videos, or figures into `public/media/<post-slug>/` (or import images in `src/assets/`).
3. Push to `main` — GitHub Actions builds and publishes the updated site automatically.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Switching to `warningsciencecontent.com`

When ready to point the apex domain at GitHub Pages:

1. Add `public/CNAME` containing `warningsciencecontent.com`.
2. Update `astro.config.mjs` to set `site = 'https://warningsciencecontent.com'` and `base = '/'`.
3. Point the apex domain `A` records at GitHub Pages while keeping `blog.warningsciencecontent.com` pointed at HostGator.
