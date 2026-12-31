import type { ReactNode } from 'react'
import { SenCodeCopyButton } from '@/src/components/SenCode/SenCodeCopyButton'
import { JsonLd } from '../JsonLd'
import { packageName, siteUrl } from '../site'
import { components } from './components'
import { componentCode } from './source'

const card =
  'rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10'
const heading = 'text-2xl font-black tracking-normal'
const body = 'mt-3 text-sm leading-6 text-site-muted'

function Command({ label, code }: { label: string; code: string }) {
  return (
    <div className="relative mt-4">
      <pre
        role="region"
        aria-label={label}
        tabIndex={0}
        className="bg-site-ink text-site-canvas overflow-x-auto rounded py-4 pr-20 pl-4 text-sm"
      >
        <code>{code}</code>
      </pre>
      <SenCodeCopyButton code={code} />
    </div>
  )
}

/** When to use a component, how to install it and its accessibility notes. Shared by every component page. */
export function ComponentReference({
  slug,
  children,
}: {
  slug: string
  children?: ReactNode
}) {
  const { name, whenToUse, accessibility } = components.find(
    (c) => c.slug === slug
  )!
  // Typography is CSS classes, so it has no component source.
  const packages =
    slug === 'typography' ? undefined : componentCode(`Sen${name}`).install
  const trail = [
    ['Home', '/'],
    ['Components', '/components'],
    [name, `/components/${slug}`],
  ]

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-4 py-16 md:grid-cols-2 md:py-24">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map(([label, path], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: label,
            item: new URL(path, siteUrl).href,
          })),
        }}
      />
      <article className={card}>
        <h2 className={heading}>When to use it</h2>
        <p className={body}>{whenToUse}</p>
      </article>

      <article className={card}>
        <h2 className={heading}>Accessibility and keyboard</h2>
        <ul className={`${body} list-disc space-y-2 pl-5`}>
          {accessibility.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </article>

      <article className={`${card} min-w-0 md:col-span-2`}>
        <h2 className={heading}>Install</h2>
        <p className={body}>
          Install the package, then import its stylesheet once in your root
          layout.
        </p>
        <Command label="Install command" code={`npm install ${packageName}`} />
        <Command
          label="Stylesheet import"
          code={`import '${packageName}/sen-ui.css'`}
        />
        <p className={body}>
          Or skip the package. “Copy code” under each example on this page
          copies one complete file that works in a project with Tailwind CSS
          {packages
            ? ', after you run this command.'
            : '. There is nothing else to install.'}
        </p>
        {packages && (
          <Command label="Packages for copied code" code={packages} />
        )}
      </article>
      {children && (
        <div className="grid min-w-0 gap-4 md:col-span-2">{children}</div>
      )}
    </section>
  )
}
