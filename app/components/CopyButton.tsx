'use client'

import { useState } from 'react'

export function CopyButton({
  label,
  name,
  code,
}: {
  label: string
  /** What the code is, for screen readers. */
  name: string
  code: string
}) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus('Copied!')
    } catch {
      setStatus('Copy failed')
    }
    setTimeout(() => setStatus(''), 1500)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="bg-site-link text-site-canvas hover:bg-site-ink focus-visible:outline-site-ink min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span aria-live="polite">{status || label}</span>
      <span className="sr-only">: {name}</span>
    </button>
  )
}
