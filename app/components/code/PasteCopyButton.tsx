const escapeAttribute = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// The inline handler keeps everything in one Server Component file. A strict Content Security Policy blocks it.
export function SenCodeCopyButton({ code }: { code: string }) {
  const copy =
    "navigator.clipboard.writeText(this.dataset.code).then(() => { this.textContent = 'Copied!'; setTimeout(() => { this.textContent = 'Copy' }, 1500) })"
  const className =
    'absolute top-2 right-2 rounded bg-gray-700 px-2 py-1 text-xs text-white hover:bg-gray-600 focus:ring-2 focus:ring-blue-400 focus:outline-none'

  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<button type="button" class="${className}" data-code="${escapeAttribute(code)}" onclick="${copy}">Copy</button>`,
      }}
    />
  )
}
