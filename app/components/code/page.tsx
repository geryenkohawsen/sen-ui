import { SenCode } from '@/src'
import CodeMaxHeightExample from './CodeMaxHeightExample'
import { ComponentReference } from '../ComponentReference'
import { ExampleCode } from '../ExampleCode'
import { componentMetadata } from '../components'
import { componentCode } from '../source'

export const metadata = componentMetadata('code')

const standalone = componentCode('SenCode')

const inkImage =
  'https://images.unsplash.com/photo-1764112434647-bfd7d5ccb10d?auto=format&fit=crop&fm=jpg&q=80&w=2400'

const tsxExample = `import { SenButton } from '@geryenkohawsen/sen-ui'

export default function Example() {
  return <SenButton>Click Me</SenButton>
}
`.trim()

const tsExample = `function greet(name: string): string {
  return \`Hello, \${name}!\`
}

console.log(greet('World'))
`.trim()

const themeExample = (theme: string) => `import { SenCode } from '@/src'

const code = ${JSON.stringify(tsExample)}

export default function CodeThemeExample() {
  return <SenCode code={code} language="ts" theme="${theme}" />
}
`

const usageCode = `import { SenCode } from '@geryenkohawsen/sen-ui'

export default function Page() {
  return (
    <SenCode
      code={\`const greeting = 'hello world'\`}
      language="ts"
      theme="catppuccin-macchiato"
      maxHeight="320px"
    />
  )
}
`.trim()

const props = [
  ['code', 'string (required)'],
  ['language', "'tsx' | 'jsx' | 'ts' | 'js' (default 'tsx')"],
  [
    'theme',
    "'catppuccin-macchiato' | 'dark-plus' | 'one-dark-pro' | 'monokai' (default 'catppuccin-macchiato')",
  ],
  ['maxHeight', "string — '320px', '20rem', etc."],
  ['style', 'React.CSSProperties — applied to the outer container'],
]

const themes = [
  {
    name: 'catppuccin-macchiato',
    blurb: 'Soft pastel default — calm contrast for long reads.',
  },
  {
    name: 'dark-plus',
    blurb: 'VS Code feel — familiar to most developers.',
  },
  {
    name: 'one-dark-pro',
    blurb: 'Atom heritage — punchy syntax, deep navy ground.',
  },
  {
    name: 'monokai',
    blurb: 'High-contrast classic — reads great on projectors and slides.',
  },
] as const

export default function PageCode() {
  return (
    <main className="w-full max-w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div className="min-w-0">
          <h1 className="max-w-6xl text-[clamp(2.8rem,6vw,5.9rem)] leading-[0.94] font-black tracking-normal text-balance">
            Syntax-highlighted code, server-rendered, no flash.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-site-muted">
            SenCode wraps Shiki to ship pre-highlighted markup from the server.
            Highlighting adds no client JavaScript. Pick a theme, pick a
            language, drop the snippet in.
          </p>
          <div className="mt-9">
            <SenCode code={tsxExample} language="tsx" />
          </div>
        </div>

        <div className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-site-line bg-site-primary shadow-2xl shadow-site-ink/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ backgroundImage: `url(${inkImage})` }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-site-ink/85 via-site-ink/35 to-site-ink/55" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7">
            <p className="max-w-sm text-2xl leading-tight font-black text-white">
              Code as text — readable first, decorated second.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 md:py-24">
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[0.98] font-black tracking-normal text-balance">
              Four themes, one component.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-site-muted">
              All themes are preloaded so switching is instant — no extra fetch,
              no client-side highlight pass.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {themes.map((t) => (
            <article
              key={t.name}
              className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15"
            >
              <div className="flex items-end justify-between gap-4 border-b border-site-line p-6">
                <div>
                  <h3 className="font-mono text-xs tracking-[0.18em] text-site-link uppercase">
                    theme
                  </h3>
                  <p className="mt-2 text-xl font-black tracking-normal">
                    {t.name}
                  </p>
                </div>
                <p className="max-w-[18rem] text-right text-xs leading-5 text-site-muted">
                  {t.blurb}
                </p>
              </div>
              <div className="p-4 sm:p-6">
                <SenCode code={tsExample} language="ts" theme={t.name} />
                <ExampleCode
                  name={`Code with the ${t.name} theme`}
                  source={themeExample(t.name)}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-flow-dense gap-4 py-16 md:grid-cols-6 md:py-24">
        <article className="rounded-[2rem] border border-site-line bg-site-accent p-7 text-neutral-950 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">
            Languages
          </h2>
          <p className="mt-3 text-sm leading-6 text-neutral-700">
            Preloaded for fast SSR. Use what fits the snippet.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-3">
            {(['tsx', 'jsx', 'ts', 'js'] as const).map((l) => (
              <li
                key={l}
                className="rounded-xl bg-white/60 px-3 py-2 text-center font-mono text-sm font-bold tracking-tight"
              >
                {l}
              </li>
            ))}
          </ul>
        </article>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/10 md:col-span-4">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">
              maxHeight
            </h2>
            <p className="mt-3 text-sm leading-6 text-site-muted">
              Cap the block when a snippet would otherwise dominate the page —
              the inner area scrolls, the copy button stays pinned.
            </p>
          </div>
          <div className="p-4 sm:p-7">
            <CodeMaxHeightExample />
            <ExampleCode name="Code with a maximum height" file="code/CodeMaxHeightExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-3">
          <h3 className="text-sm font-black tracking-[0.2em] text-site-link uppercase">
            Server component
          </h3>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Rendered async at the server. The result is plain HTML — no client
            JS needed for the highlight, only for the copy button.
          </p>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-3">
          <h3 className="text-sm font-black tracking-[0.2em] text-site-link uppercase">
            Copy built in
          </h3>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Top-right copy button uses the Clipboard API — no extra config and
            no extra dependency to install.
          </p>
        </article>
      </section>

      <ComponentReference slug="code" />

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-[0.86fr_1.14fr] md:py-24">
        <aside className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">
            API reference
          </h2>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Every prop SenCode uses. Other pre props are accepted by the type but
            ignored.
          </p>

          <div className="mt-8">
            <h3 className="text-sm font-black tracking-[0.2em] text-site-muted uppercase">
              Props
            </h3>
            <dl className="mt-3 space-y-3">
              {props.map(([name, value]) => (
                <div
                  key={name}
                  className="rounded-2xl border border-site-line bg-site-canvas p-4"
                >
                  <dt className="font-mono text-xs text-site-link">{name}</dt>
                  <dd className="mt-1 text-sm text-site-muted">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">
              Drop-in usage
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-site-muted">
              The whole API surface in one snippet — code in, syntax out.
            </p>
          </div>
          <div className="p-4 sm:p-7">
            <SenCode code={usageCode} language="tsx" />
          </div>

          <div className="border-t border-site-line p-7">
            <h3 className="text-sm font-black tracking-[0.2em] text-site-muted uppercase">
              Full standalone implementation
            </h3>
          </div>
          <div className="p-4 sm:p-7">
            <SenCode code={standalone.code} language="tsx" maxHeight="440px" />
          </div>
        </article>
      </section>
    </main>
  )
}
