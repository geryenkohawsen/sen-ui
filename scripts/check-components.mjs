// Fails when a component is missing its npm export, its page, its entry in app/components/components.tsx, or its title or description.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import ts from 'typescript'

const listFile = 'app/components/components.tsx'
const { outputText } = ts.transpileModule(readFileSync(listFile, 'utf8'), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
  },
})
const list = {}
new Function('require', 'exports', outputText)(
  createRequire(import.meta.url),
  list
)

const folders = (path) =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name)

const slugs = list.components.map(({ slug }) => slug)
const errors = slugs
  .filter((slug, i) => slugs.indexOf(slug) !== i)
  .map((slug) => `"${slug}" is in ${listFile} twice`)

// Every component in src/components, and every page folder, needs an entry.
const expected = new Set([
  ...folders('src/components').map((n) => n.replace(/^Sen/, '').toLowerCase()),
  ...folders('app/components'),
])
for (const slug of expected) {
  if (!slugs.includes(slug))
    errors.push(`"${slug}" is missing from ${listFile}`)
}

// The npm package exports only what src/index.ts exports.
const index = readFileSync('src/index.ts', 'utf8')
for (const name of folders('src/components')) {
  if (!index.includes(`'./components/${name}'`))
    errors.push(`${name} is not exported from src/index.ts`)
}

for (const { slug, name, description } of list.components) {
  const page = `app/components/${slug}/page.tsx`
  if (!name?.trim()) errors.push(`"${slug}" has no name, so it has no title`)
  if (!description?.trim()) errors.push(`"${slug}" has no description`)
  if (!existsSync(page)) {
    errors.push(`"${slug}" has no page at ${page}`)
    continue
  }
  const source = readFileSync(page, 'utf8')
  if (
    !source.includes(`export const metadata = componentMetadata('${slug}')`)
  ) {
    errors.push(`${page} must export componentMetadata('${slug}') as metadata`)
  }
  if (!source.includes(`<ComponentReference slug="${slug}"`)) {
    errors.push(`${page} must render <ComponentReference slug="${slug}">`)
  }
}

if (errors.length) {
  console.error(`Component check failed:\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`Component check passed: ${slugs.length} components`)
