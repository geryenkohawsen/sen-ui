import { SenCheckbox, SenCode } from '@/src'
import CheckboxDescriptionExample from './CheckboxDescriptionExample'
import CheckboxDisabledExample from './CheckboxDisabledExample'
import CheckboxFormExample from './CheckboxFormExample'
import CheckboxGroupExample from './CheckboxGroupExample'
import CheckboxToggleExample from './CheckboxToggleExample'
import { ComponentReference } from '../ComponentReference'
import { ExampleCode } from '../ExampleCode'
import { componentMetadata } from '../components'
import { componentCode } from '../source'

export const metadata = componentMetadata('checkbox')

const stillnessImage =
  'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&fm=jpg&q=80&w=2400'

const standalone = componentCode('SenCheckbox')

const usageCode = `'use client'

import { useState } from 'react'
import { SenCheckbox } from '@geryenkohawsen/sen-ui'

export function NotificationToggle() {
  const [enabled, setEnabled] = useState(false)

  return (
    <SenCheckbox
      name="notifications"
      label="Enable notifications"
      description="We'll only ping you about meaningful events."
      checked={enabled}
      onChange={(e) => setEnabled(e.target.checked)}
    />
  )
}
`.trim()

const props = [
  ['label', 'string (required)'],
  ['description', 'string'],
  ['id', 'string — falls back to name, then a generated id'],
  ['name', 'string'],
  ['disabled', 'boolean (default false)'],
  ['className', 'string — added to the wrapper'],
  ['native input props', 'checked, onChange, onBlur, ref, value'],
]

const principles = [
  [
    'Required label',
    'Every checkbox carries a visible label so screen readers and humans agree on intent.',
  ],
  [
    'Optional description',
    'Add a quiet subtitle when the choice has consequences worth surfacing.',
  ],
  [
    'Form-friendly',
    'forwardRef and native input props mean React Hook Form, Formik, or plain forms all work.',
  ],
]

export default function PageCheckbox() {
  return (
    <main className="w-full max-w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div>
          <h1 className="max-w-6xl text-[clamp(2.8rem,6vw,5.9rem)] leading-[0.94] font-black tracking-normal text-balance">
            A quiet yes or no, with the label always visible.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-site-muted">
            SenCheckbox stays out of the way — a native input, a required label,
            an optional description, and a forwarded ref so it slots into any
            form library without ceremony.
          </p>
          <div className="mt-9 rounded-2xl border border-site-line bg-site-secondary p-5">
            <div className="rounded-xl bg-site-canvas p-5 text-neutral-950">
              <SenCheckbox
                label="Send me product updates"
                description="One short email per release, never more."
                defaultChecked
              />
            </div>
          </div>
        </div>

        <div className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-site-line bg-site-primary shadow-2xl shadow-site-ink/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ backgroundImage: `url(${stillnessImage})` }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-site-ink/85 via-site-ink/35 to-site-ink/55" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7">
            <p className="max-w-sm text-2xl leading-tight font-black text-white">
              One choice at a time, made obvious.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-flow-dense gap-4 py-16 md:grid-cols-6 md:py-24">
        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15 md:col-span-3">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">
              Controlled
            </h2>
            <p className="mt-3 text-sm leading-6 text-site-muted">
              Track the value yourself — the checkbox is a thin wrapper over the
              native input, so React state owns the truth.
            </p>
          </div>
          <div className="bg-site-canvas p-7 text-neutral-950">
            <CheckboxToggleExample />
            <ExampleCode name="Controlled checkbox" file="checkbox/CheckboxToggleExample.tsx" />
          </div>
        </article>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-accent text-neutral-950 shadow-2xl shadow-site-ink/15 md:col-span-3">
          <div className="border-b border-black/10 p-7">
            <h2 className="text-2xl font-black tracking-normal">
              React Hook Form
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-700">
              Drop into a Controller. The checked boolean flows out cleanly via
              onChange.
            </p>
          </div>
          <div className="bg-white p-7">
            <CheckboxFormExample />
            <ExampleCode name="Checkbox with React Hook Form" file="checkbox/CheckboxFormExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Disabled</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Stay visible without inviting interaction.
          </p>
          <div className="mt-7 rounded-2xl bg-site-canvas p-5 text-neutral-950">
            <CheckboxDisabledExample />
            <ExampleCode name="Disabled checkboxes" file="checkbox/CheckboxDisabledExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">
            With description
          </h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Surface the consequence without hiding it in a tooltip.
          </p>
          <div className="mt-7 rounded-2xl bg-site-canvas p-5 text-neutral-950">
            <CheckboxDescriptionExample />
            <ExampleCode name="Checkbox with a description" file="checkbox/CheckboxDescriptionExample.tsx" />
          </div>
        </article>

        <article className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10 md:col-span-2">
          <h2 className="text-2xl font-black tracking-normal">Group</h2>
          <p className="mt-3 text-sm leading-6 text-site-muted">
            Stack independent toggles. For one-of-many, reach for SenRadio.
          </p>
          <div className="mt-7 rounded-2xl bg-site-canvas p-5 text-neutral-950">
            <CheckboxGroupExample />
            <ExampleCode name="Checkbox group" file="checkbox/CheckboxGroupExample.tsx" />
          </div>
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

      <ComponentReference slug="checkbox" />

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-[0.86fr_1.14fr] md:py-24">
        <aside className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">
            Standalone requirements
          </h2>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Copy the component when you want the behavior without installing the
            full library.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <h3 className="text-sm font-black tracking-[0.2em] text-site-muted uppercase">
                Dependencies
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-site-muted">
                <li>React 18 or newer</li>
                <li>Tailwind CSS</li>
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
              A controlled checkbox with description — the most common shape in
              real product forms.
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
