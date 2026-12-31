import { SenCode } from '@/src'
import TableBasicExample from './TableBasicExample'
import TableClickableExample from './TableClickableExample'
import TableNoZebraExample from './TableNoZebraExample'
import { ComponentReference } from '../ComponentReference'
import { ExampleCode } from '../ExampleCode'
import { componentMetadata } from '../components'
import { componentCode } from '../source'

export const metadata = componentMetadata('table')

const standalone = componentCode('SenTable')

const fieldsImage =
  'https://images.unsplash.com/photo-1764112434647-bfd7d5ccb10d?auto=format&fit=crop&fm=jpg&q=80&w=2400'

const usageCode = `'use client'

import { SenTable } from '@geryenkohawsen/sen-ui'
import type { SenTableColumn } from '@geryenkohawsen/sen-ui'

type User = { id: number; name: string; email: string; isActive: boolean }

const columns: SenTableColumn<User>[] = [
  { key: 'name', header: 'Name', align: 'left' },
  { key: 'email', header: 'Email', align: 'left' },
  {
    key: 'isActive',
    header: 'Status',
    align: 'center',
    render: (value) => (value ? 'Active' : 'Inactive'),
  },
]

export function UsersTable({ data }: { data: User[] }) {
  return (
    <SenTable
      columns={columns}
      data={data}
      zebra
      onRowClick={(row) => console.log(row.id)}
    />
  )
}
`.trim()

const columnApiCode = `interface SenTableColumn<TData> {
  key: keyof TData          // which row property to read
  header: string            // column heading
  align?: 'left' | 'center' | 'right'
  render?: (value, row) => ReactNode  // custom cell content
}
`.trim()

const props = [
  ['columns', 'SenTableColumn<TData>[] (required)'],
  ['data', 'TData[] (required)'],
  ['zebra', 'boolean — alternating row tint (default true)'],
  ['onRowClick', '(row: TData) => void — makes rows keyboard-actionable'],
  ['showCheckbox', 'boolean — adds an empty first column (default false)'],
  ['className', 'string'],
  ['native table props', 'aria-*, id, style, etc.'],
]

const principles = [
  [
    'Typed columns',
    'Column keys are constrained to keyof TData — typos surface at compile time, not at runtime.',
  ],
  [
    'Render escape hatch',
    'Drop in any ReactNode per cell — badges, links, formatted dates — without forking the table.',
  ],
  [
    'Keyboard rows',
    'When onRowClick is set, rows become focusable and respond to Enter and Space.',
  ],
]

export default function PageTable() {
  return (
    <main className="w-full max-w-full overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        <div>
          <h1 className="max-w-6xl text-[clamp(2.8rem,6vw,5.9rem)] leading-[0.94] font-black tracking-normal text-balance">
            Rows of data, calmly arranged.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-site-muted">
            SenTable is a typed, headless-feeling table — give it columns and
            data, customize cells with a render function, and it stays out of
            the way.
          </p>

          <div className="mt-9 overflow-hidden rounded-2xl border border-site-line bg-site-secondary p-3">
            <div className="overflow-hidden rounded-xl bg-site-canvas p-4">
              <TableBasicExample />
            </div>
          </div>
        </div>

        <div className="group relative min-h-[30rem] overflow-hidden rounded-[2rem] border border-site-line bg-site-primary shadow-2xl shadow-site-ink/20">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90 mix-blend-luminosity transition-transform duration-700 ease-out group-hover:scale-105"
            style={{ backgroundImage: `url(${fieldsImage})` }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-site-ink/85 via-site-ink/35 to-site-ink/55" />
          <div className="relative z-10 flex h-full flex-col justify-end p-7">
            <p className="max-w-sm text-2xl leading-tight font-black text-white">
              Rice paddies — orderly rows that make the field readable.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-flow-dense gap-4 py-16 md:grid-cols-6 md:py-24">
        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15 md:col-span-3">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">Basic</h2>
            <p className="mt-3 text-sm leading-6 text-site-muted">
              Columns plus data — zebra striping is on by default for legibility
              over long lists.
            </p>
          </div>
          <div className="bg-site-canvas p-4 sm:p-7">
            <TableBasicExample />
            <ExampleCode name="Basic table" file="table/TableBasicExample.tsx" />
          </div>
        </article>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-secondary shadow-2xl shadow-site-ink/15 md:col-span-3">
          <div className="border-b border-site-line p-7">
            <h2 className="text-2xl font-black tracking-normal">No zebra</h2>
            <p className="mt-3 text-sm leading-6 text-site-muted">
              Cleaner for short tables and dense numeric data.
            </p>
          </div>
          <div className="bg-site-canvas p-4 sm:p-7">
            <TableNoZebraExample />
            <ExampleCode name="Table without zebra rows" file="table/TableNoZebraExample.tsx" />
          </div>
        </article>

        <article className="overflow-hidden rounded-[2rem] border border-site-line bg-site-accent text-neutral-950 shadow-2xl shadow-site-ink/15 md:col-span-6">
          <div className="border-b border-black/10 p-7">
            <h2 className="text-2xl font-black tracking-normal">
              Clickable rows + custom render
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-700">
              Pass <code>onRowClick</code> and rows become focusable buttons.
              Use the <code>render</code> column option for badges, money,
              dates, or anything that is not just text.
            </p>
          </div>
          <div className="bg-white p-4 sm:p-7">
            <TableClickableExample />
            <ExampleCode name="Table with clickable rows" file="table/TableClickableExample.tsx" />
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

      <section className="mx-auto max-w-7xl py-16 md:py-24">
        <div className="mb-8">
          <h2 className="text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[0.98] font-black tracking-normal text-balance">
            The column shape.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-site-muted">
            Columns are plain objects, typed against the row data. The render
            function is the only escape hatch you need.
          </p>
        </div>
        <SenCode code={columnApiCode} language="ts" />
      </section>

      <ComponentReference slug="table" />

      <section className="mx-auto grid max-w-7xl gap-4 py-16 md:grid-cols-[0.86fr_1.14fr] md:py-24">
        <aside className="rounded-[2rem] border border-site-line bg-site-secondary p-7 shadow-2xl shadow-site-ink/10">
          <h2 className="text-2xl font-black tracking-normal">
            API reference
          </h2>
          <p className="mt-4 text-sm leading-6 text-site-muted">
            Generic over <code>TData</code>. Pass-through to native table props.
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
              The full shape — typed columns, custom render, click handler.
            </p>
          </div>
          <div className="p-4 sm:p-7">
            <SenCode code={usageCode} language="tsx" maxHeight="440px" />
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
