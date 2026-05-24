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

## Projects content collection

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

Define a Zod schema in `src/content/config.ts` so frontmatter is type-checked at build.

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
    config.ts
    projects/
      .gitkeep              # or one placeholder entry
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

## Working style

- Ask clarifying questions when something is genuinely ambiguous rather than guessing
- Before creating or modifying multiple files, summarize the planned change and wait for approval
- Prefer small, reviewable commits with clear messages
- Avoid em-dashes in any prose written for the site