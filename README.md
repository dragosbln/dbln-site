# dbln-site

Personal site of Dragos Bilaniuc. Next.js (App Router, static export) deployed to Firebase Hosting.

## Stack

- **Next.js 16** with `output: "export"` — the whole site is prerendered to static HTML at build time; no server, no Cloud Functions.
- **TypeScript**, strict.
- **CSS Modules** per component, design tokens in `src/app/globals.css`.
- **Fonts** self-hosted via `next/font/google` (Newsreader, Hanken Grotesk, Spline Sans Mono).
- **Firebase Hosting**, project `dbln-b56ec`, serving `out/`.
- **Plausible** (cloud) for analytics — cookieless, loaded via the official
  npm tracker; boots only on the canonical host and stays off preview
  channels (see AGENTS.md, "Analytics").

## Development

```bash
npm install
npm run dev      # dev server on http://localhost:3000
npm run lint
npm run build    # static export into out/
```

Preview the production build locally with Firebase's own hosting rules
(clean URLs, redirects, headers), which the in-page section links rely on:

```bash
firebase serve --only hosting -p 4176
```

## Deployment

GitHub Actions handles both channels:

- **Push to `main`** → build + deploy to the live channel (`.github/workflows/deploy-live.yml`).
- **Pull request** → build + deploy to a temporary preview channel, URL commented on the PR (`.github/workflows/deploy-preview.yml`).

Both need the repo secret `FIREBASE_SERVICE_ACCOUNT_DBLN_B56EC` (a Firebase service-account JSON with Hosting deploy rights; generate via `firebase init hosting:github` or the Firebase console).

Manual deploy, if ever needed:

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## SEO / machine-readable surfaces

The metadata for each public page comes from `src/lib/metadata.ts` and the
content files. An article's frontmatter may carry `metaTitle` (the search
title), `metaDescription` (the summary for search results and share cards)
and `cardTitle` (the title on the share card). Without a `cardTitle`, the
card shows the article's own `title` when it is 70 characters or shorter and
the `metaTitle` otherwise (`src/lib/cardTitle.ts`). The article heading and
RSS items continue to use `title` and `excerpt`. The Markdown export adds
`author` and `canonical` and leaves those three fields out.

- `src/app/robots.ts` allows search crawlers. Firebase sets `noindex` on Markdown copies and the public CV.
- `src/app/sitemap.ts` uses substantive update dates. Bump the relevant page date when it changes. The Writing date in `src/content/blog.ts` also applies to RSS.
- `src/app/llms.txt/route.ts` follows the [llmstxt.org](https://llmstxt.org) format (plain H2 headings, `- [name](url): notes` entries under them) and takes its lines from the content files. It and `src/lib/schema.ts` share the portfolio summaries in `src/content/work.ts`.
- `/customer-operations-review` is the review destination. Firebase permanently redirects `/review` to it; the app has no route for the old page. The homepage retains its `#review` section.

### Social previews

Run `npm run build` first for the site fonts, then
`node scripts/render-cover-png.mts --social` to render the five non-article
cards. Edit the artwork in `scripts/social-art.mjs`, update the matching alt text
and versioned paths in `src/content/social.ts`, and commit the PNGs in
`public/images/social/`. Run `npm run build` again to include and verify them.
Article covers still use `node scripts/render-cover-png.mts <slug>`.

`npm run build` runs `scripts/check-metadata.mts` on the exported HTML,
images, sitemap, reading guide and redirect configuration. To test changes
locally with Firebase's redirects and headers, use the Hosting preview above.

## Structure

```
src/
  app/          # routes, layout, global styles, metadata routes
  components/   # one folder per component: <Name>.tsx + <Name>.module.css + index.ts
                # shared pieces at the top level; a page's own sections under components/pages/<page>/
  content/      # site.ts — single source of truth for copy and identity
  lib/          # schema.ts and other helpers
```
