import type { Metadata } from 'next'
import Link from 'next/link'
import { components } from './components'

export const metadata: Metadata = {
  title: 'React and Tailwind CSS components',
  description: `Browse the Sen UI components: ${components.map(({ name }) => name).join(', ')}. Each page has examples and code to copy.`,
}

export default function ComponentsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pt-9 pb-14 sm:px-6 sm:pt-12">
      <h1 className="mb-5 text-4xl font-semibold tracking-tight sm:mb-6 sm:text-5xl">
        Components
      </h1>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4 sm:gap-5">
        {components.map(({ name, slug, description, thumbnail }) => (
          <li key={slug}>
            <Link
              href={`/components/${slug}`}
              aria-labelledby={`component-${slug}`}
              className="block h-full rounded-xl border border-site-line bg-site-secondary transition-colors hover:border-site-link hover:bg-site-canvas focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-site-ink"
            >
              <article>
                <div
                  aria-hidden="true"
                  className="grid aspect-[2/1] place-items-center overflow-clip rounded-t-[11px] border-b border-site-line bg-site-tint sm:aspect-video"
                >
                  {thumbnail}
                </div>
                <h2
                  id={`component-${slug}`}
                  className="px-4 pt-3.5 text-base font-semibold text-site-ink"
                >
                  {name}
                </h2>
                <p className="px-4 pt-1 pb-4 text-sm leading-5 text-site-muted sm:min-h-15">
                  {description}
                </p>
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
