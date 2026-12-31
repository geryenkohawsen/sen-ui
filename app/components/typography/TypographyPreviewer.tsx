'use client'
import { SenCodeCopyButton } from '@/src/components/SenCode/SenCodeCopyButton'
import { CopyButton } from '../CopyButton'
/* ------------------------------------------------------------------ */
/*  <TypographyPreviewer> – Client wrapper with shared state          */
/* ------------------------------------------------------------------ */

import React, { useId, useState } from 'react'

export function TypographyPreviewer() {
  // Shared sample text state (defaults to classic pangram)
  const [sampleText, setSampleText] = useState(
    'The quick brown fox jumps over the lazy dog.'
  )
  const inputId = useId()

  /** Available utility classes, kept in a simple array for easy mapping. */
  const utilities: Omit<PreviewBlockProps, 'sampleText'>[] = [
    {
      label: 'H1',
      tag: 'h1',
      className: 'typography-h1',
      tailwind: 'text-[2.5rem]/[1.2]',
    },
    {
      label: 'H2',
      tag: 'h2',
      className: 'typography-h2',
      tailwind: 'text-[2rem]/[1.3]',
    },
    {
      label: 'H3',
      tag: 'h3',
      className: 'typography-h3',
      tailwind: 'text-[1.75rem]/[1.4]',
    },
    {
      label: 'H4',
      tag: 'h4',
      className: 'typography-h4',
      tailwind: 'text-[1.5rem]/[1.5]',
    },
    {
      label: 'H5',
      tag: 'h5',
      className: 'typography-h5',
      tailwind: 'text-[1.25rem]/[1.6]',
    },
    {
      label: 'H6',
      tag: 'h6',
      className: 'typography-h6',
      tailwind: 'text-[1rem]/[1.7]',
    },
    {
      label: 'Paragraph',
      tag: 'p',
      className: 'typography-p',
      tailwind: 'text-[1rem]/[1.6]',
    },
  ]

  return (
    <>
      {/* --- Live controls ------------------------------------------------ */}
      <fieldset className="mb-12 space-y-2">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-site-ink"
        >
          Sample text&nbsp;(updates all previews)
        </label>
        <input
          id={inputId}
          type="text"
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          className="w-full rounded border border-site-link bg-site-secondary px-3 py-2 text-sm text-site-ink focus-visible:outline-site-ink"
        />
      </fieldset>

      {/* --- Preview list -------------------------------------------------- */}
      <section className="space-y-8">
        {utilities.map((util) => (
          <PreviewBlock
            key={util.label}
            {...util}
            sampleText={sampleText}
          />
        ))}
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ */
/*  <PreviewBlock> – renders the live sample + its JSX snippet       */
/* ------------------------------------------------------------------ */
interface PreviewBlockProps {
  /** Human-readable label (e.g. “H1”). */
  label: string
  /** The element to use. */
  tag: string
  /** The same style as plain Tailwind classes, for projects without the npm package. */
  tailwind: string
  /** Tailwind utility class to apply (e.g. `typography-h1`). */
  className: string
  /** The text to render in the sample. */
  sampleText: string
}

/**
 * Renders one preview row: the live example plus the exact JSX you’d write.
 */
function PreviewBlock({
  label,
  tag,
  className,
  tailwind,
  sampleText,
}: PreviewBlockProps) {
  const jsx = (classes: string) =>
    `<${tag} className="${classes}">\n  {${JSON.stringify(sampleText)}}\n</${tag}>`
  const snippet = jsx(className)

  return (
    <div className="border-b border-site-ink/30 pb-8">
      {/* Live example */}
      <div className={`${className} mb-2 wrap-anywhere`}>{sampleText}</div>

      <div className="relative">
        <pre
          role="region"
          aria-label={`${label} render snippet`}
          tabIndex={0}
          className="overflow-x-auto rounded bg-site-ink py-4 pr-20 pl-4 text-sm text-site-canvas"
        >
          <code>{snippet}</code>
        </pre>
        <SenCodeCopyButton code={snippet} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <CopyButton
          label="Copy code"
          name={`${label}, no install needed`}
          code={jsx(tailwind)}
        />
        <CopyButton label="Copy npm version" name={label} code={snippet} />
      </div>
    </div>
  )
}
