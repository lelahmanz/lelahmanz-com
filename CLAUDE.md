# lelahmanz.com

Personal website for Lelah Manz. The full product spec lives in `spec.md`; this file is Claude Code's persistent context across sessions. When in doubt about scope, content, or visual direction, defer to `spec.md`.

## What this is

A personal site with two routes in v1: a landing page and a projects list. Presentable but not actively shared yet. Designed to grow into a writing site over time. Hosted on Cloudflare Pages.

Guiding principle: substance over polish.

## Stack

- Astro (latest stable)
- Deployed to Cloudflare Pages via GitHub integration
- TypeScript for any scripting
- Markdown for content; projects implemented as an Astro content collection
- No CSS framework; hand-written CSS in a small global stylesheet plus per-component styles where needed
- No JavaScript shipped to the client unless absolutely necessary (Astro's default behavior)

## Conventions

- Single centered column, max-width around 640px
- System font stack for sans-serif; no custom web fonts in v1
- Light and dark mode via `prefers-color-scheme`, no manual toggle
- Semantic HTML, proper landmarks, keyboard navigable, sufficient color contrast
- Mobile-first responsive

## Color tokens (warm clay accent)

Use these as CSS variables in `global.css`:

```css
:root {
  --bg: #faf9f6;
  --text: #1a1a1a;
  --muted: #555;
  --accent: #a85a3a;     /* warm clay */
  --border: #e5e3de;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #15161a;
    --text: #e8e6e1;
    --muted: #a8a6a1;
    --accent: #d18b6a;   /* lighter warm clay */
    --border: #2a2c32;
  }
}
```

`--accent` is used only on links and small accent details. Body text uses `--text`.

## Site nav

Every page includes a small site nav:

- "Lelah Manz" wordmark on the left, links to `/`
- "Projects" link on the right

Keep it small (around 0.95rem), no border, just spacing. Active page can be visually marked with a subtle accent underline or weight bump.

## Projects content collection (Astro v6 pattern)

Projects live in `src/content/projects/*.md`. Each file has frontmatter:

```yaml
---
title: "Project name"
url: "https://..."
description: "One sentence about what it is."
date: 2026-05-24
tag: "Built with Claude Code"   # optional
---
```

Collection config lives in `src/content.config.ts` (note: NOT `src/content/config.ts`, which is the legacy v5 location and will fail to build in v6). It must use the new Content Layer API: import `glob` from `astro/loaders` and pass it as the collection's `loader`. Import `z` from `astro/zod`, not from `astro:content`.

Example:

```typescript
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    description: z.string(),
    date: z.coerce.date(),
    tag: z.string().optional(),
  }),
});

export const collections = { projects };
```

The `/projects` page reads the collection, sorts by `date` descending, and renders each as a small card: title (linked to `url`, opens in new tab), description, optional tag in `--muted` color.

## Critical: noindex until launch

Every page must include this meta tag in its `<head>`:

```html
<meta name="robots" content="noindex, nofollow" />
```

And `public/robots.txt` must contain:

```
User-agent: *
Disallow: /
```

Removing both of these in a single commit is the deliberate launch action. Do not remove either of them in unrelated work.

## Suggested project structure

```
src/
  components/
    SiteNav.astro
    ProjectCard.astro
  content/
    projects/
      .gitkeep              # or one placeholder entry
  content.config.ts         # v6 location, NOT src/content/config.ts
  layouts/
    BaseLayout.astro        # head, noindex meta, theme tokens, nav, footer
  pages/
    index.astro             # landing
    projects.astro          # projects list
  styles/
    global.css              # CSS variables, base styles
public/
  robots.txt                # Disallow: /
astro.config.mjs            # Cloudflare adapter
```

## Future-ready, not future-built

Do not scaffold `/about`, `/writing`, or `/now` routes in v1. The layout, tokens, and styles should make adding them trivial later, but the routes themselves should not exist yet.

## Images

Personal photos are welcome on the site (e.g. the Stinson photo on the landing page). Avoid stock imagery, generic illustrations, or decorative graphics; if it isn't personally meaningful, it shouldn't be there.

Conventions for images:

- Store under `public/images/`
- Convert HEIC to JPEG before adding, strip EXIF metadata (HEIC files from iPhone contain GPS coordinates), and resize to at most 1600px on the longest edge
- Always include intrinsic `width` and `height` attributes on `<img>` to prevent layout shift
- Always include descriptive `alt` text
- Use `loading="lazy"` for any image below the fold
- Use a `<figure>` and `<figcaption>` when an image has a caption

## Working style

- Ask clarifying questions when something is genuinely ambiguous rather than guessing
- Before creating or modifying multiple files, summarize the planned change and wait for approval
- Prefer small, reviewable commits with clear messages
- Avoid em-dashes in any prose written for the site
