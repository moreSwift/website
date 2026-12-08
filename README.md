# moreSwift website

The homepage for [moreSwift](https://moreswift.dev), the open-source collective behind
[SwiftCrossUI](https://swiftcrossui.dev) and [Swift Bundler](https://swiftbundler.dev).

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) with the Cloudflare adapter
- [Tailwind CSS](https://tailwindcss.com) v4
- [shadcn-svelte](https://shadcn-svelte.com) components (in `src/lib/components/ui`)
- [Phosphor](https://phosphoricons.com) icons via `phosphor-svelte`
- Source Serif 4, Source Sans 3 and JetBrains Mono, self-hosted with Fontsource

## Developing

```sh
bun install
bun run dev
```

The dev server runs at <http://localhost:5175>.

Useful checks:

```sh
bun run check   # svelte-check
bun run lint    # prettier + eslint
bun run build   # production build
```

## Open Graph images

Social previews are generated from the editable sources in `scripts/og/`:

- `scripts/og/index.html` → `static/og.png` (1200×630)
- `scripts/og/swift-bundler-3-0.svg` → `static/images/blog/swift-bundler-3.0-poster.png` (1200×675)

```sh
bun run og
```

To regenerate only one target, pass part of its source or output path:

```sh
bun run og swift-bundler-3-0
bun run og static/og.png
```

The generator uses a local Chrome or Chromium installation. If it can’t find one, set
`CHROME_PATH` to the browser executable.

## Structure

- `src/routes/+page.svelte` — landing page composition
- `src/lib/components/site/` — page sections and shared UI components
- `src/lib/components/ui/` — shadcn-svelte primitives
- `src/lib/content/` — projects, videos, principles, community links and platform data
- `src/lib/site.ts` — external URLs and navigation
- `src/routes/layout.css` — theme tokens, fonts and shared utilities
- `scripts/og/index.html` — editable Open Graph template for `static/og.png`
- `scripts/og/swift-bundler-3-0.svg` — editable Open Graph artwork for the Swift Bundler 3.0 post
- `scripts/generate-og.mjs` — renders the Open Graph sources to PNG
- `static/images/showcase/` — cross-platform app screenshots
- `static/images/video-thumbnails/` — YouTube thumbnails

Prefer reusing the shadcn primitives (or making a shared site component more generic) over
writing bespoke markup for each section.
