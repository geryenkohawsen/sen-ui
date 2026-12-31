<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Rules

- Published URLs are permanent. Never rename, move or remove a page that is live.
- Get the owner's approval before each commit, push or deploy. One approval does not cover the next.

## Add a component

1. **Source:** add `src/components/Sen<Name>/` and export it from `src/index.ts` if the npm package should include it.
2. **Component list:** add an entry to `app/components/components.tsx`. The components index, sitemap, `/llms.txt`, page title and search description all read from it.
   - `slug` is the lowercase name without `Sen`. It becomes a permanent URL.
   - `description` is one plain sentence.
   - `install` is `{ from: 'npm' }` only when the published package exports the component and it works there. Otherwise use `source` and say how to copy it.
3. **Page:** add `app/components/<slug>/page.tsx` as a Server Component. Export `metadata = componentMetadata('<slug>')` and render `<ComponentReference slug="<slug>">`. Put interactive demos in separate `'use client'` files.
4. **Examples and props:** show a full example with its import, and props that match `props.ts`. Run each example before you add it.
5. **Check:** run `npm run check:components`. `npm run lint` and `npm run build` run it too. It fails when a component has no page, list entry, title or description.

After publishing to npm, update `release` in `app/site.ts` and any `install` entries that changed.
