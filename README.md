# 🍳 My Kitchen

A personal kitchen blog and recipe collection built with [Astro](https://astro.build) and deployed to GitHub Pages.

**Live site:** https://cprvling.github.io/test01/

---

## Getting started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Install dependencies
```bash
npm ci
```

### Run the development server
```bash
npm run dev
```

The site will be available at `http://localhost:4321/test01/`.

---

## Adding content

### New recipe

Create a new file in `src/content/recipes/`:

```bash
touch src/content/recipes/my-new-recipe.md
```

Use this frontmatter template:

```yaml
---
title: "My Recipe"
description: "A short description."
pubDate: 2024-03-01
tags: ["tag1", "tag2"]
category: "Dinner"
servings: 4
prepTime: "15 minutes"
cookTime: "30 minutes"
totalTime: "45 minutes"
ingredients:
  - "1 cup ingredient A"
  - "2 tbsp ingredient B"
steps:
  - "First, do this."
  - "Then do that."
notes: "Optional tips and substitutions."
---

Optional longer description in Markdown below the frontmatter.
```

### New blog post

Create a new file in `src/content/blog/`:

```bash
touch src/content/blog/my-new-post.md
```

```yaml
---
title: "My Post Title"
description: "A short description for SEO and listing pages."
pubDate: 2024-03-01
tags: ["tag1", "tag2"]
heroImage: "https://..." # optional
---

Post content in Markdown.
```

---

## Build

```bash
npm run build
```

The static output is written to `./dist/`.

## Preview production build

```bash
npm run preview
```

---

## Deployment

The site deploys automatically to GitHub Pages on every push to `main` via the GitHub Actions workflow in `.github/workflows/deploy.yml`.

**Manual deploy:**
1. Go to **Actions → Deploy to GitHub Pages → Run workflow**
2. Choose branch `main` and click **Run workflow**

**First-time setup:**
- Go to **Settings → Pages**
- Source: **GitHub Actions**
