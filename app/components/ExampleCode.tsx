import { CopyButton } from './CopyButton'
import { npmCode, pasteCode, readExample } from './source'

/** Copy buttons for one demo. `file` is the example's path in app/components, or pass its `source`. */
export function ExampleCode({
  name,
  ...example
}: { name: string } & ({ file: string } | { source: string })) {
  const source = 'file' in example ? readExample(example.file) : example.source
  const paste = pasteCode(source)
  const npm = npmCode(source)

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <CopyButton label="Copy code" name={name} code={paste.code} />
      <CopyButton label="Copy npm version" name={name} code={npm.code} />
      {paste.install && (
        <p className="w-full text-xs leading-5">
          Also run <code>{paste.install}</code>
          {!npm.install && ' for the first one'}.
        </p>
      )}
    </div>
  )
}
