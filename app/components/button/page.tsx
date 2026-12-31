import { SenButton, SenCode } from '@/src'
import ButtonClickExample from './ButtonClickExample'
import ButtonDisabledExample from './ButtonDisabledExample'
import ButtonLoadingExample from './ButtonLoadingExample'
import ButtonSizesExample from './ButtonSizesExample'
import ButtonVariantsExample from './ButtonVariantsExample'
import { ComponentReference } from '../ComponentReference'
import { ExampleCode } from '../ExampleCode'
import { componentMetadata } from '../components'
import { componentCode } from '../source'

export const metadata = componentMetadata('button')

const simplicityImage =
  'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&fm=jpg&q=80&w=2400'

const standalone = componentCode('SenButton')

const usageCode = `'use client'

import { SenButton } from '@geryenkohawsen/sen-ui'

export function SaveButton() {
  return (
    <SenButton type="button" variant="success" onClick={() => alert('Saved')}>
      Save changes
    </SenButton>
  )
}
`.trim()

const props = [
  ['variant', "'primary' | 'secondary' | 'danger' | 'success' (default 'primary')"],
  ['size', "'sm' | 'md' | 'lg' (default 'md')"],
  ['loading', 'boolean (default false)'],
  ['className', 'string'],
  ['children', 'React.ReactNode'],
  ['native button props', 'onClick, disabled, type, aria-*'],
]

export default function PageButton() {
  return (
    <main className="w-full max-w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div>
          <h1 className="max-w-6xl text-[clamp(2.8rem,6vw,5.9rem)] leading-[0.94] font-black tracking-normal text-balance">
            Buttons with simple choices and obvious intent.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-site-muted">
            SenButton keeps the interaction vocabulary compact: variants, sizes,
            disabled state, and loading state. That restraint makes product
            flows easier to scan and harder to misuse.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <SenButton size="lg">Primary action</SenButton>
            <SenButton variant="secondary" size="lg">
              Secondary action
            </SenButton>
          </div>
        </div>

        <div className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-site-line bg-site-primary shadow-2xl shadow-site-ink/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ backgroundImage: `url(${simplicityImage})` }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-site-ink/85 via-site-ink/35 to-site-ink/55" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7">
            <p className="max-w-sm text-2xl leading-tight font-black text-white">
              A clear surface, a clear next step, no extra decoration.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-flow-dense gap-4 py-16 md:grid-cols-6 md:py-24">
        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/15 md:col-span-3">
          <h2 className="text-2xl font-black tracking-normal">Variants</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Four tones cover the most common product decisions without creating
            a sprawling button taxonomy.
          </p>
          <div className="mt-7">
            <ButtonVariantsExample />
            <ExampleCode name="Button variants" file="button/ButtonVariantsExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-accent p-7 text-neutral-950 shadow-2xl shadow-site-ink/15 md:col-span-3">
          <h2 className="text-2xl font-black tracking-normal">Sizes</h2>
          <p className="mt-3 text-sm leading-6 text-neutral-700">
            Size maps to density. Use small inside compact toolbars, medium for
            forms, and large for high-confidence calls to action.
          </p>
          <div className="mt-7">
            <ButtonSizesExample />
            <ExampleCode name="Button sizes" file="button/ButtonSizesExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Loading</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Preserve layout while the action is in progress.
          </p>
          <div className="mt-7">
            <ButtonLoadingExample />
            <ExampleCode name="Loading buttons" file="button/ButtonLoadingExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Disabled</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Keep unavailable actions visible without inviting interaction.
          </p>
          <div className="mt-7">
            <ButtonDisabledExample />
            <ExampleCode name="Disabled buttons" file="button/ButtonDisabledExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Click handler</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Native button props pass through for normal React event handling.
          </p>
          <div className="mt-7">
            <ButtonClickExample />
            <ExampleCode name="Button with a click handler" file="button/ButtonClickExample.tsx" />
          </div>
        </article>
      </section>

      <ComponentReference slug="button">
        <article className="min-w-0 overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15">
          <h2 className="border-b border-site-line p-7 text-2xl font-black tracking-normal">
            Quick usage
          </h2>
          <div className="p-4 sm:p-7">
            <SenCode code={usageCode} language="tsx" />
          </div>
        </article>
      </ComponentReference>

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-[0.86fr_1.14fr] md:py-24">
        <aside className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">
            Standalone requirements
          </h2>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Copy the component into another project when you want the behavior
            without installing the full library.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <h3 className="text-sm font-black tracking-[0.2em] text-site-muted uppercase">
                Dependencies
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-site-muted">
                <li>React 18 or newer</li>
                <li>Tailwind CSS</li>
                <li>TypeScript for the exported prop types</li>
              </ul>
            </div>

            <div>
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
          </div>
        </aside>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">
              Use SenButton standalone
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-site-muted">
              This is the full portable implementation, including variants,
              sizes, loading state, disabled handling, and native button prop
              passthrough.
            </p>
          </div>
          <div className="p-4 sm:p-7">
            <SenCode code={standalone.code} language="tsx" maxHeight="440px" />
          </div>
        </article>
      </section>
    </main>
  )
}
