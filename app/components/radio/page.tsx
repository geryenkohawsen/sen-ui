import { SenCode } from '@/src'
import RadioControlledExample from './RadioControlledExample'
import RadioDisabledExample from './RadioDisabledExample'
import RadioFormExample from './RadioFormExample'
import RadioNoLabelExample from './RadioNoLabelExample'
import { ComponentReference } from '../ComponentReference'
import { ExampleCode } from '../ExampleCode'
import { componentMetadata } from '../components'
import { componentCode } from '../source'

export const metadata = componentMetadata('radio')

const pebblesImage =
  'https://images.unsplash.com/photo-1764112434647-bfd7d5ccb10d?auto=format&fit=crop&fm=jpg&q=80&w=2400'

const standalone = componentCode('SenRadio')

const usageCode = `'use client'

import { useState } from 'react'
import { SenRadio } from '@geryenkohawsen/sen-ui'

export function PlanPicker() {
  const [plan, setPlan] = useState('free')

  return (
    <fieldset className="space-y-2">
      <legend>Pick a plan</legend>
      {['free', 'pro', 'team'].map((p) => (
        <SenRadio
          key={p}
          id={\`plan-\${p}\`}
          name="plan"
          value={p}
          label={p}
          checked={plan === p}
          onChange={() => setPlan(p)}
        />
      ))}
    </fieldset>
  )
}
`.trim()

const props = [
  ['id', 'string (required) — pairs label to input'],
  ['name', 'string (required) — groups one-of-many'],
  ['value', 'string (required)'],
  ['label', 'string'],
  ['checked', 'boolean — leave out, or use defaultChecked, for uncontrolled'],
  ['disabled', 'boolean (default false)'],
  ['onChange', '(e: ChangeEvent<HTMLInputElement>) => void'],
  ['className', 'string — added to the wrapper'],
  ['native input props', 'ref, onBlur, required, aria-*, etc.'],
]

const principles = [
  [
    'One choice in a group',
    'Use radios when the user must pick exactly one. For independent toggles reach for SenCheckbox.',
  ],
  [
    'Same name, different values',
    'Group radios with a shared name attribute. The browser handles exclusivity natively.',
  ],
  [
    'Form-friendly ref',
    'forwardRef makes integration with React Hook Form, Formik, or vanilla refs frictionless.',
  ],
]

export default function PageRadio() {
  return (
    <main className="w-full max-w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div>
          <h1 className="max-w-6xl text-[clamp(2.8rem,6vw,5.9rem)] leading-[0.94] font-black tracking-normal text-balance">
            One choice from many, no second thoughts.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-site-muted">
            SenRadio is a thin, accessible wrapper over a native radio input. It
            keeps keyboard semantics, focus rings, and form integration for
            free, and adds nothing else.
          </p>

          <div className="mt-9 rounded-2xl border border-site-line bg-site-secondary p-5">
            <div className="rounded-xl bg-site-canvas p-5 text-neutral-900">
              <RadioControlledExample />
              <ExampleCode name="Controlled radio group" file="radio/RadioControlledExample.tsx" />
            </div>
          </div>
        </div>

        <div className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-site-line bg-site-primary shadow-2xl shadow-site-ink/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ backgroundImage: `url(${pebblesImage})` }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-site-ink/85 via-site-ink/35 to-site-ink/55" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7">
            <p className="max-w-sm text-2xl leading-tight font-black text-white">
              Stepping stones — only one foot down at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-flow-dense gap-4 py-16 md:grid-cols-6 md:py-24">
        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-accent text-neutral-950 shadow-2xl shadow-site-ink/15 md:col-span-4">
          <div className="border-b border-black/10 p-7">
            <h2 className="text-2xl font-black tracking-normal">
              React Hook Form
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-700">
              Use a Controller and call <code>field.onChange</code> with the new
              value. Same shape as a native radio group, none of the wiring.
            </p>
          </div>
          <div className="bg-white p-7">
            <RadioFormExample />
            <ExampleCode name="Radio group with React Hook Form" file="radio/RadioFormExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Disabled</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Show a locked option without removing it from the group.
          </p>
          <div className="mt-7 rounded-2xl bg-site-canvas p-5 text-neutral-900">
            <RadioDisabledExample />
            <ExampleCode name="Disabled radio" file="radio/RadioDisabledExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">No label</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Skip the label prop when a custom layout supplies its own, and
            add an aria-label.
          </p>
          <div className="mt-7 rounded-2xl bg-site-canvas p-5 text-neutral-900">
            <RadioNoLabelExample />
            <ExampleCode name="Radios without labels" file="radio/RadioNoLabelExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">
            Accessibility
          </h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Wrap groups in <code>fieldset</code> with a <code>legend</code>.
            Native arrow-key navigation comes for free.
          </p>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Tip</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            More than five options? A select probably reads faster.
          </p>
        </article>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-3 md:py-24">
        {principles.map(([title, body]) => (
          <article
            key={title}
            className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10"
          >
            <h3 className="text-sm font-black tracking-[0.2em] text-site-link uppercase">
              {title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-site-muted">{body}</p>
          </article>
        ))}
      </section>

      <ComponentReference slug="radio" />

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-[0.86fr_1.14fr] md:py-24">
        <aside className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">
            Standalone requirements
          </h2>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Copy the component into another project for a frictionless radio.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <h3 className="text-sm font-black tracking-[0.2em] text-site-muted uppercase">
                Dependencies
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-site-muted">
                <li>React 18 or newer</li>
                <li>Tailwind CSS</li>
                <li>TypeScript for the prop types</li>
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
              Quick usage
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-site-muted">
              A controlled radio group — the most common shape for forms.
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
