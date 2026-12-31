import type { Metadata } from 'next'
import Link from 'next/link'
import { SenCode } from '@/src'
import { components } from '../components/components'
import { packageName, release, repoUrl } from '../site'

export const metadata: Metadata = {
  title: 'Installation and getting started',
  description:
    'Install Sen UI, an open-source React and Tailwind CSS component library, with npm, yarn, pnpm or bun.',
}

const installCommands = [
  ['npm', 'npm install'],
  ['yarn', 'yarn add'],
  ['pnpm', 'pnpm add'],
  ['bun', 'bun add'],
]

const setupCode = `// app/layout.tsx
import '@geryenkohawsen/sen-ui/sen-ui.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
`.trim()

const usageCode = `// app/page.tsx
import { SenButton } from '@geryenkohawsen/sen-ui'

export default function Page() {
  return <SenButton>Save changes</SenButton>
}
`.trim()

const names = components.map(({ name }) => name).join(', ')

const heading = 'mb-3 text-xl font-semibold text-site-ink'

export default function DocsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="mb-4 text-3xl font-bold">📚 Getting Started</h1>
      <p className="mb-6 text-site-muted">
        Sen UI is a free, open-source library of React components styled with
        Tailwind CSS. You can install it from npm, or copy a component&apos;s
        source into your project.
      </p>
      <p className="mb-6 text-site-muted">
        Install <b>{packageName}</b> using your favorite package
        manager:
      </p>
      <div className="space-y-4">
        {installCommands.map(([manager, command]) => (
          <div key={manager}>
            <span className="font-semibold">{manager}</span>
            <pre
              role="region"
              aria-label={`${manager} install command`}
              tabIndex={0}
              className="mt-1 overflow-x-auto rounded bg-site-secondary p-3 text-sm text-site-ink focus-visible:outline-site-ink dark:bg-site-ink dark:text-site-canvas"
            >
              <code>
                {command} {packageName}
              </code>
            </pre>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-10 leading-7 text-site-muted">
        <section>
          <h2 className={heading}>How do I set it up?</h2>
          <p className="mb-3">
            After installing, import the stylesheet once in your root layout.
          </p>
          <SenCode code={setupCode} />
          <p className="my-3">Then import a component and use it.</p>
          <SenCode code={usageCode} />
        </section>

        <section>
          <h2 className={heading}>Which versions does it support?</h2>
          <p>
            Version {release.version} of the npm package supports React{' '}
            {release.react} and Next.js {release.next}. The
            package needs Next.js because Header and Icon use its link and image
            components.
          </p>
          <p className="mt-3">
            The stylesheet is already built with Tailwind CSS {release.tailwind}
            , so you do not need Tailwind CSS to use the package. It includes
            Tailwind&apos;s base reset. You need your own Tailwind CSS setup to
            restyle components with utility classes, or to use copied source.
          </p>
        </section>

        <section>
          <h2 className={heading}>Which components are in the npm package?</h2>
          <p>
            All of them: {names}. See the{' '}
            <Link href="/components" className="underline underline-offset-4">
              component pages
            </Link>{' '}
            for examples.
          </p>
        </section>

        <section>
          <h2 className={heading}>Can I copy the code instead?</h2>
          <p>
            Yes. “Copy code” under each example copies one complete file with
            the component inside. Your project needs Tailwind CSS and, for
            Header and Icon, Next.js. Code also needs Shiki, and the React Hook
            Form examples need react-hook-form. The page shows the command.
          </p>
        </section>

        <section>
          <h2 className={heading}>Is it free?</h2>
          <p>
            Yes. Sen UI is free to use, including in commercial projects, under
            the{' '}
            <a
              href={`${repoUrl}/blob/main/LICENSE`}
              className="underline underline-offset-4"
            >
              MIT License
            </a>
            . Keep the copyright and license notice in copies of the source.
          </p>
        </section>

        <section>
          <h2 className={heading}>Does it work with TypeScript?</h2>
          <p>
            Yes. The components are written in TypeScript, and the npm package
            includes type definitions.
          </p>
        </section>

        <section>
          <h2 className={heading}>Does it work with Server Components?</h2>
          <p>
            Yes. Every component can be rendered in a Server Component. To pass
            an event handler such as onClick, use the component in a file that
            starts with &apos;use client&apos;. Code is the exception: it only
            works in Server Components.
          </p>
        </section>
      </div>
      <div className="mt-8 flex flex-wrap gap-4 font-semibold text-site-ink [&_a]:underline [&_a]:underline-offset-4">
        <a
          href="https://www.npmjs.com/package/@geryenkohawsen/sen-ui"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on npmjs.com ↗
        </a>
        <a href={repoUrl}>GitHub</a>
        <a href="https://www.gery.jp">Portfolio</a>
      </div>
    </main>
  )
}
