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

1. **Source:** add `src/components/Sen<Name>/` with `Sen<Name>.tsx`, `props.ts` and `index.ts`, and export it from `src/index.ts`. Add `'use client'` only when the component needs hooks or browser APIs, and then list the file in `tsup.config.ts` too.
2. **Component list:** add an entry to `app/components/components.tsx`. The components index, sitemap, `/llms.txt`, page title and search description all read from it.
   - `slug` is the lowercase name without `Sen`. It becomes a permanent URL.
   - `description` is one plain sentence.
3. **Page:** add `app/components/<slug>/page.tsx` as a Server Component. Export `metadata = componentMetadata('<slug>')` and render `<ComponentReference slug="<slug>">`.
4. **Examples and props:** put each example in its own file with one default export and no props, importing only from `@/src`. Render `<ExampleCode>` under it. It builds the copied code from the real source (`app/components/source.ts`), so never write that code by hand. Do not rely on class order to override a style, because copied code has no `tailwind-merge`. Show props that match `props.ts`. Run the copied code in an empty Next.js app before you add it.
5. **Check:** run `npm run check:components`. `npm run lint` and `npm run build` run it too. It fails when a component has no npm export, page, list entry, title or description.

Publish to npm before you deploy a page that describes the new version, and update `release` in `app/site.ts` to match.
