import type { Metadata } from 'next'
import type { ReactNode } from 'react'

interface ComponentEntry {
  name: string
  slug: string
  /** One line for the components index, search description and llms.txt. */
  description: string
  whenToUse: string
  /** 'npm' when the published package exports it and it works there. Otherwise say how to copy it. */
  install:
    | { from: 'npm' }
    | { from: 'source'; note: string; command?: string }
  accessibility: string[]
  thumbnail: ReactNode
}

/** Every component page. The components index, page metadata, sitemap and llms.txt all read this list. */
export const components: ComponentEntry[] = [
  {
    name: 'Button',
    slug: 'button',
    description: 'Trigger actions with clear variants and loading states.',
    whenToUse:
      'SenButton is a button with four color variants, three sizes and a loading state. Use it for actions such as saving a form or opening a dialog. For moving to another page, use a link.',
    install: { from: 'npm' },
    accessibility: [
      'It renders a native button, so Tab moves focus to it and Enter or Space presses it.',
      'While loading is true the button is disabled, and a hidden “Loading…” status is added for screen readers.',
      'Inside a form, a button submits by default. Set type="button" when it should not.',
    ],
    thumbnail: (
      <div className="flex items-center gap-2 text-[11px] font-medium">
        <span className="rounded-md bg-site-link px-3 py-1.5 text-site-canvas">
          Save changes
        </span>
        <span className="rounded-md border border-site-line bg-site-secondary px-3 py-1.5 text-site-link">
          Cancel
        </span>
      </div>
    ),
  },
  {
    name: 'Checkbox',
    slug: 'checkbox',
    description: 'Select one or more options in a form.',
    whenToUse:
      'SenCheckbox is a native checkbox with a label and an optional description. Use it for settings people can turn on or off on their own. When people must pick one option from a group, use Radio.',
    install: {
      from: 'source',
      note: 'SenCheckbox is not in the npm package yet. Copy the full implementation on this page into your project. It needs only React and Tailwind CSS.',
    },
    accessibility: [
      'It renders a native checkbox, so Tab moves focus to it and Space toggles it.',
      'Always pass id or name. The label and description are linked to the input through it.',
      'The description is connected with aria-describedby, so screen readers can read it with the label.',
    ],
    thumbnail: (
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5">
        <span className="grid size-5 place-items-center rounded bg-site-link">
          <span className="h-2.5 w-1.5 rotate-45 border-r-2 border-b-2 border-site-canvas" />
        </span>
        <span className="h-1.5 w-24 rounded-full bg-site-primary" />
        <span className="size-5 rounded border border-site-primary" />
        <span className="h-1.5 w-18 rounded-full bg-site-line" />
      </div>
    ),
  },
  {
    name: 'Code',
    slug: 'code',
    description: 'Show syntax-highlighted snippets with a copy button.',
    whenToUse:
      'SenCode shows a code snippet with syntax highlighting and a copy button. Use it in documentation and articles to show TypeScript, JavaScript, TSX or JSX.',
    install: {
      from: 'source',
      note: 'Copy the source for now. The SenCode in the npm package fails when it is rendered in a Server Component. Keep the src/components/SenCode and src/utils/shiki.ts paths, and install Shiki. It also uses Tailwind CSS classes.',
      command: 'npm install shiki@3 @shikijs/langs@3 @shikijs/themes@3',
    },
    accessibility: [
      'The code is real text in the HTML, so it can be selected and read by screen readers.',
      'The code block can take keyboard focus, so long lines can be scrolled with the arrow keys.',
      'The copy button is a native button. Its text changes to “Copied!”, but the change is not announced by a live region.',
    ],
    thumbnail: (
      <div className="w-40 rounded-lg bg-site-link p-3.5">
        <div className="flex gap-1.5">
          <span className="h-1.5 w-6 rounded-full bg-site-highlight" />
          <span className="h-1.5 w-12 rounded-full bg-site-accent" />
        </div>
        <div className="mt-2 ml-3 flex gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-site-tint" />
          <span className="h-1.5 w-11 rounded-full bg-site-accent" />
        </div>
        <div className="mt-2 h-1.5 w-3 rounded-full bg-site-highlight" />
      </div>
    ),
  },
  {
    name: 'Header',
    slug: 'header',
    description: 'Bring branding, navigation, and actions into one bar.',
    whenToUse:
      'SenHeader is a page header with a logo, navigation links and a space for actions. Use it at the top of a Next.js site or app. This page shows the version on GitHub, which is newer than the one in the npm package.',
    install: { from: 'npm' },
    accessibility: [
      'It renders a header element, with the links in a nav labelled “Main navigation”.',
      'Tab moves through the links and actions in order.',
      'In the GitHub version, the logo links to the homepage and the link for the current page has aria-current="page". npm version 0.1.8 has neither.',
      'In the GitHub version, the links are hidden on screens narrower than 640px, so add your own mobile menu if you need one.',
    ],
    thumbnail: (
      <div className="w-[82%] max-w-64 self-end rounded-t-lg border border-b-0 border-site-line bg-site-secondary">
        <div className="flex h-4 items-center gap-1 rounded-t-lg border-b border-site-tint bg-site-tint px-2">
          <span className="size-1 rounded-full bg-site-link" />
          <span className="size-1 rounded-full bg-site-primary" />
          <span className="size-1 rounded-full bg-site-line" />
          <span className="mx-auto h-1 w-16 rounded-full bg-site-line" />
        </div>
        <div className="mx-2 mt-2 flex items-center gap-2 rounded-full border border-site-tint bg-site-canvas px-2 py-1.5">
          <span className="size-3 rounded-full bg-site-link" />
          <span className="ml-auto h-1 w-4 rounded-full bg-site-link" />
          <span className="h-1 w-4 rounded-full bg-site-line" />
          <span className="ml-auto h-2 w-5 rounded-full bg-site-line" />
        </div>
        <div className="mx-4 mt-3 mb-8 space-y-1.5">
          <div className="h-1.5 w-2/5 rounded-full bg-site-tint" />
          <div className="h-1 w-3/5 rounded-full bg-site-tint" />
        </div>
      </div>
    ),
  },
  {
    name: 'Icon',
    slug: 'icon',
    description: 'Display icons for navigation and interface actions.',
    whenToUse:
      'SenIcon shows an SVG file from your public folder at 16, 24 or 32 pixels. Use it for small interface icons. The npm package does not include icon files, so add your own. Inverting icons in dark mode works in the GitHub version, but not in npm version 0.1.8.',
    install: { from: 'npm' },
    accessibility: [
      'The image has empty alt text, so screen readers skip it.',
      'When an icon is the only content of a button or link, give that button or link an aria-label.',
      'It is not focusable. Put it inside a button instead of adding a click handler to it.',
    ],
    thumbnail: (
      <div className="flex gap-2">
        <span className="grid size-9 place-items-center rounded-lg border border-site-line">
          <span className="size-3.5 rounded-sm border-2 border-site-link" />
        </span>
        <span className="grid size-9 place-items-center rounded-lg bg-site-link">
          <span className="size-3.5 rounded-full border-2 border-site-tint" />
        </span>
        <span className="grid size-9 place-items-center rounded-lg border border-site-line">
          <span className="size-3 rotate-45 rounded-[2px] border-2 border-site-link" />
        </span>
      </div>
    ),
  },
  {
    name: 'Radio',
    slug: 'radio',
    description: 'Choose a single option from a group.',
    whenToUse:
      'SenRadio is a native radio input with an optional label. Use a group of them when people must pick exactly one option. For independent on and off settings, use Checkbox.',
    install: {
      from: 'source',
      note: 'SenRadio is not in the npm package yet. Copy the full implementation on this page into your project. It needs only React and Tailwind CSS.',
    },
    accessibility: [
      'It renders a native radio input. Tab moves focus into the group and the arrow keys change the choice.',
      'Give every option in a group the same name, and wrap the group in a fieldset with a legend.',
      'The label is linked to the input through id. If you leave out label, add an aria-label.',
    ],
    thumbnail: (
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5">
        <span className="grid size-5 place-items-center rounded-full border border-site-link">
          <span className="size-2.5 rounded-full bg-site-link" />
        </span>
        <span className="h-1.5 w-24 rounded-full bg-site-primary" />
        <span className="size-5 rounded-full border border-site-primary" />
        <span className="h-1.5 w-18 rounded-full bg-site-line" />
      </div>
    ),
  },
  {
    name: 'Spinner',
    slug: 'spinner',
    description: 'Indicate when an action is still loading.',
    whenToUse:
      'SenSpinner is an animated loading icon with hidden text for screen readers. Use it when something is loading and you cannot show how much is left.',
    install: { from: 'npm' },
    accessibility: [
      'It has role="status" and hidden text, “Loading…” by default. Change the text with srText.',
      'The SVG is hidden from screen readers, and the spinner cannot take keyboard focus.',
      'The animation does not stop for people who prefer reduced motion. Add className="motion-reduce:animate-none" if your project uses Tailwind CSS.',
    ],
    thumbnail: (
      <div className="size-9 rotate-45 rounded-full border-[3px] border-site-line border-t-site-link border-r-site-highlight" />
    ),
  },
  {
    name: 'Table',
    slug: 'table',
    description: 'Present structured data in rows and columns.',
    whenToUse:
      'SenTable shows rows of data in columns you define, with optional custom cells and clickable rows. Use it for short to medium lists. It does not sort, filter or split data into pages.',
    install: {
      from: 'source',
      note: 'SenTable is not in the npm package yet. Copy its source and src/utils/cn.ts, keeping the same folders. It uses Tailwind CSS classes and the two packages below.',
      command: 'npm install clsx tailwind-merge',
    },
    accessibility: [
      'It renders a native table with column headers, so screen readers can announce rows and columns.',
      'With onRowClick, Tab moves focus to each row and Enter or Space activates it.',
      'Clickable rows have role="button", so screen readers announce them as buttons, not table rows.',
    ],
    thumbnail: (
      <div className="w-44 rounded-lg border border-site-line bg-site-canvas">
        <div className="grid grid-cols-3 gap-3 rounded-t-lg bg-site-line px-3 py-2">
          <span className="h-1.5 rounded-full bg-site-link" />
          <span className="h-1.5 rounded-full bg-site-link" />
          <span className="h-1.5 rounded-full bg-site-link" />
        </div>
        {[1, 2].map((row) => (
          <div
            key={row}
            className="grid grid-cols-3 gap-3 border-t border-site-line px-3 py-2"
          >
            <span className="h-1 rounded-full bg-site-primary" />
            <span className="h-1 w-4/5 rounded-full bg-site-line" />
            <span className="h-1 w-3/5 rounded-full bg-site-line" />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: 'Typography',
    slug: 'typography',
    description: 'Style headings and body text with a consistent scale.',
    whenToUse:
      'Sen UI has seven CSS classes that set the font size and line height of headings and paragraphs. Use them to keep text sizes the same across your pages.',
    install: { from: 'npm' },
    accessibility: [
      'The classes only change how text looks. Use real h1 to h6 and p elements so the page structure is clear to screen readers.',
      'They add no keyboard behavior.',
    ],
    thumbnail: (
      <div className="flex w-36 flex-col gap-1.5">
        <span className="text-3xl leading-none font-semibold tracking-tight text-site-link">
          Aa
        </span>
        <span className="h-1.5 rounded-full bg-site-primary" />
        <span className="h-1.5 w-3/4 rounded-full bg-site-line" />
      </div>
    ),
  },
]

/** Search title and description for a component page. The root layout adds the site name. */
export function componentMetadata(slug: string): Metadata {
  const { name, description } = components.find((c) => c.slug === slug)!
  return {
    title: `${name} for React and Tailwind CSS`,
    description: `${description} Examples and code for ${name} in Sen UI, an open-source React and Tailwind CSS component library.`,
  }
}
