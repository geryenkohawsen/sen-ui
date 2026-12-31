import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { packageName } from '../site'
import { components } from './components'

// Builds the code people copy from the real component source, so the two cannot drift apart.

const readSource = (path: string) =>
  readFileSync(join(process.cwd(), 'src', path), 'utf8')

export const readExample = (path: string) =>
  readFileSync(join(process.cwd(), 'app/components', path), 'utf8')

type Imports = Map<string, { base?: string; named: Set<string> }>

// Small stand-ins, so a pasted file does not need extra packages or a second file.
const standIns: Record<string, () => string> = {
  '../../utils/cn': () =>
    `const cn = (...classes: (string | false | null | undefined)[]) =>\n  classes.filter(Boolean).join(' ')\n`,
  '../../utils/shiki': () => readSource('utils/shiki.ts'),
  './SenCodeCopyButton': () => readExample('code/PasteCopyButton.tsx'),
}

/** Splits a file into its 'use client' line, its imports and the rest. */
function parse(source: string) {
  const isClient = source.startsWith("'use client'")
  let body = source.replace(/^'use client'\s*/, '')
  const imports: { type: string; clause: string; from: string }[] = []
  for (
    let match;
    (match = /^\s*import (type )?([^']+?) from '([^']+)'\n/.exec(body));
    body = body.slice(match[0].length)
  ) {
    imports.push({ type: match[1] ?? '', clause: match[2], from: match[3] })
  }
  return { isClient, imports, body: body.trim() }
}

function addImport(all: Imports, key: string, clause: string) {
  const [, base, named] = /^(\w+)?,?\s*(?:\{([^}]*)\})?$/.exec(clause)!
  const entry = all.get(key) ?? { named: new Set<string>() }
  entry.base ??= base
  for (const name of named?.split(',') ?? []) {
    if (name.trim()) entry.named.add(name.trim())
  }
  all.set(key, entry)
}

function printImports(all: Imports) {
  return [...all]
    .sort(
      ([a], [b]) =>
        Number(a.startsWith('type ')) - Number(b.startsWith('type '))
    )
    .map(([key, { base, named }]) => {
      const [type, from] = key.startsWith('type ')
        ? ['type ', key.slice(5)]
        : ['', key]
      const names = named.size ? `{ ${[...named].join(', ')} }` : ''
      return `import ${type}${[base, names].filter(Boolean).join(', ')} from '${from}'`
    })
    .join('\n')
}

/** The npm packages a file needs, besides React and Next.js. */
function installCommand(modules: string[]) {
  const packages = new Set(
    modules
      .map((name) => name.replace(/^type /, '').split('/')[0])
      .filter((name) => !['react', 'next', '@geryenkohawsen'].includes(name))
      .map((name) => (name === 'shiki' ? 'shiki@3' : name))
  )
  return packages.size ? `npm install ${[...packages].join(' ')}` : undefined
}

/** Puts components, and everything they use, into one file. */
function bundle(names: string[], example?: string) {
  const imports: Imports = new Map()
  const parts: string[] = []
  const seen = new Set<string>()
  let isClient = false

  function add(id: string, source: string, isPrivate = !!example) {
    if (seen.has(id)) return
    seen.add(id)
    const file = parse(source)
    isClient ||= file.isClient
    for (const { type, clause, from } of file.imports) {
      const sibling = /^\.\.\/(Sen\w+)$/.exec(from)
      if (sibling) addComponent(sibling[1], true)
      else if (standIns[from]) add(from, standIns[from](), true)
      else if (from === '@/src') {
        for (const name of clause.match(/\w+/g) ?? []) {
          if (isComponent(name)) addComponent(name)
        }
      } else if (!from.startsWith('.')) addImport(imports, type + from, clause)
    }
    let { body } = file
    if (id !== 'example') {
      body = body
        .replace(/^export default (?=(async )?function )/m, 'export ')
        .replace(/^export default \w+$/m, '')
      // Next.js pages may only export the page, and the prop docs are noise next to an example.
      if (isPrivate) body = body.replace(/^export /gm, '')
      if (example) {
        body = body
          .replace(/\n\n +\/\*\*[\s\S]*?\*\/\n/g, '\n')
          .replace(/^ *\/\*\*[\s\S]*?\*\/\n/gm, '')
      }
    }
    parts.push(body.trim())
  }

  function addComponent(name: string, isPrivate?: boolean) {
    for (const file of ['props.ts', `${name}.tsx`]) {
      const path = `components/${name}/${file}`
      add(path, readSource(path), isPrivate)
    }
  }

  names.forEach((name) => addComponent(name))
  if (example) add('example', example)

  const code = [isClient && "'use client'", printImports(imports), ...parts]
    .filter(Boolean)
    .join('\n\n')
    .replace(/\n{3,}/g, '\n\n')
  return { code: `${code}\n`, install: installCommand([...imports.keys()]) }
}

const isComponent = (name: string) =>
  components.some((c) => `Sen${c.name}` === name)

/** One component as a single file. */
export const componentCode = (name: string) => bundle([name])

/** An example with its components, as a single file. */
export const pasteCode = (example: string) => bundle([], example)

/** The same example, importing from the npm package. */
export const npmCode = (example: string) => ({
  code: example.replaceAll("'@/src'", `'${packageName}'`),
  install: installCommand(
    parse(example)
      .imports.map(({ from }) => from)
      .filter((from) => from !== '@/src')
  ),
})
