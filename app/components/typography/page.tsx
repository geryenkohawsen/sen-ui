// app/(docs)/typography/page.tsx
import { SenCode } from '@/src'
import { ComponentReference } from '../ComponentReference'
import { componentMetadata } from '../components'
import { TypographyPreviewer } from './TypographyPreviewer'

/* ------------------------------------------------------------------ */
/*  Page metadata (improves SEO & accessibility)                      */
/* ------------------------------------------------------------------ */
export const metadata = componentMetadata('typography')

const usageCode = `export function ArticleIntro() {
  return (
    <>
      <h1 className="typography-h1">Page title</h1>
      <p className="typography-p">Body text.</p>
    </>
  )
}
`.trim()

const classes = [
  ['typography-h1', '2.5rem, line height 1.2'],
  ['typography-h2', '2rem, line height 1.3'],
  ['typography-h3', '1.75rem, line height 1.4'],
  ['typography-h4', '1.5rem, line height 1.5'],
  ['typography-h5', '1.25rem, line height 1.6'],
  ['typography-h6', '1rem, line height 1.7'],
  ['typography-p', '1rem, line height 1.6'],
]

/* ------------------------------------------------------------------ */
/*  Typography docs page (Server Component shell)                     */
/* ------------------------------------------------------------------ */
export default function TypographyDocsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-12 px-4 py-16">
      {/* Intro */}
      <section aria-labelledby="typography-docs-heading">
        <h1 id="typography-docs-heading" className="typography-h1 mb-4">
          Typography
        </h1>
        <p className="typography-p">
          Sen UI ships zero-dependency <strong>utility classes</strong> for
          headings&nbsp;H1–H6 and paragraphs. Type inside the box below to
          preview your own copy in every style.
        </p>
      </section>

      {/* Interactive previewer */}
      <TypographyPreviewer />

      <ComponentReference slug="typography">
        <article className="min-w-0 overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15">
          <h2 className="border-b border-site-line p-7 text-2xl font-black tracking-normal">
            Quick usage
          </h2>
          <div className="p-4 sm:p-7">
            <SenCode code={usageCode} language="tsx" />
          </div>
        </article>
        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">Classes</h2>
          <dl className="mt-5 grid gap-3 md:grid-cols-2">
            {classes.map(([name, value]) => (
              <div
                key={name}
                className="rounded-2xl border border-site-line bg-site-canvas p-4"
              >
                <dt className="font-mono text-xs text-site-link">{name}</dt>
                <dd className="mt-1 text-sm text-site-muted">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </ComponentReference>
    </main>
  )
}
