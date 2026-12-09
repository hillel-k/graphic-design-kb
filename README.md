# Graphic Design Knowledge Base

A modular, evergreen reference library for graphic design—built with **Fumadocs** (Next.js + Tailwind CSS + shadcn/ui aesthetic) and deployed to **GitHub Pages**.

- **Live site:** https://hillel-k.github.io/graphic-design-kb/
- **All knowledge base articles:** located in `content/docs/` as clean Markdown/MDX files.

## Adding New Modules

1. Add a new `.mdx` file inside `content/docs/<section>/` with a `title` in frontmatter.
2. Add its filename (without `.mdx`) to that folder's `meta.json` (or create a new folder + `meta.json` and list it in `content/docs/meta.json`).
3. Commit and push to `main` — GitHub Actions automatically rebuilds and publishes the site.

## Local Development

```bash
npm install
npm run dev
```
