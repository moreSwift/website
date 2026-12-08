# Blog

The blog is part of the main `moreswift.dev` site. Posts are markdown files with YAML frontmatter, rendered at build time.

## Add a post

Create a file in `src/content/blog/`:

```sh
src/content/blog/my-post.md
```

Use a filename that reads well as a URL. A leading date prefix is optional and is stripped from the slug:

```text
2026-11-29-my-post.md  ->  /blog/my-post
my-post.md             ->  /blog/my-post
```

## Frontmatter

```yaml
---
title: "My post"
description: "One sentence that explains what the post is about."
date: 2026-11-29
tags: ["swift-bundler", "release"]
author: "Rohan van Klinken"
draft: false
image: "/images/blog/my-post-poster.png"
---
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Used as the page title and in RSS. |
| `description` | yes | Used as the meta description, post summary and RSS description. |
| `date` | yes | `YYYY-MM-DD`. Posts are sorted newest first. |
| `tags` | no | Array of tag slugs. `Swift Bundler` becomes `swift-bundler`; `swift-bundler` stays `swift-bundler`. |
| `author` | no | Defaults to `Rohan van Klinken`. |
| `draft` | no | `true` hides the post in production. Drafts are visible in `bun run dev`. |
| `image` | no | Open Graph image. Defaults to `/og.png`. Put images in `static/images/blog/`. |
| `updated` | no | `YYYY-MM-DD`, if the post has been revised. |
| `canonical` | no | Defaults to `https://moreswift.dev/blog/<slug>`. |

Do not put an H1 in the body if you are using the frontmatter `title`; the page renders the title separately and strips a leading H1. Use `##` and below inside the post.

## Tags

Tags are slugged from whatever you write:

- `Swift Bundler` → `swift-bundler`
- `SwiftCrossUI` → `swiftcrossui`
- `moreSwift` → `moreswift`

The display labels live in `src/lib/blog/format.ts`. Add a label there if a new tag needs special capitalisation (for example `swift-bundler` → `Swift Bundler`); otherwise the fallback title-cases the slug.

Tag pages are generated at `/blog/tag/<tag>`.

## Images

Put post images in `static/images/blog/` and reference them with an absolute path:

```md
![Alt text](/images/blog/my-post-demo.gif)
```

The article styles make images full-width, rounded and bordered.

Post preview images can be generated from an SVG source in `scripts/og/`. Add the target to
`scripts/generate-og.mjs`, then run `bun run og`. The Swift Bundler 3.0 preview is rendered from
`scripts/og/swift-bundler-3-0.svg`.

## Code blocks

Fenced code blocks are highlighted with Shiki. Loaded languages:

`swift`, `bash`, `shell`, `toml`, `json`, `diff`, `javascript`, `typescript`, `html`, `css`, `markdown`, `yaml`.

Anything else falls back to plain text. Inline code uses the site's monospace font at a smaller size.

## Rendering

The blog uses SvelteKit server loads and pre-renders every page at build time:

- `/blog` — index
- `/blog/[slug]` — post
- `/blog/tag/[tag]` — tag index
- `/blog/rss.xml` — RSS feed
- `/sitemap.xml` — sitemap (includes the blog)

The routes export `prerender = true`, and the dynamic routes provide `entries()` so SvelteKit knows every slug and tag at build time. The markdown is read with `import.meta.glob` and rendered with `markdown-it` + `shiki` during the build; it is not rendered in the browser.

## Development

```sh
bun run dev
bun run check
bun run build
```

Drafts are shown in development with a “Draft” badge. They are excluded from the production build, RSS and sitemap.

## Files

- `src/content/blog/*.md` — posts
- `src/lib/blog/server.ts` — frontmatter parsing, sorting, tag lookup, markdown rendering
- `src/lib/blog/format.ts` — tag slugs/labels, date formatting
- `src/lib/blog/types.ts` — shared types
- `src/lib/components/blog/PostList.svelte` — shared post list
- `src/routes/blog/*` — blog routes
- `static/images/blog/` — post images
