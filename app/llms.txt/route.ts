import { components } from '../components/components'
import { packageName, release, repoUrl, siteUrl } from '../site'

export const dynamic = 'force-static'

export function GET() {
  const fromSource = components.filter((c) => c.install.from === 'source')

  const text = `# Sen UI

> Sen UI is a free, open-source library of React components styled with Tailwind CSS. It is released under the MIT License.

The npm package is ${packageName}. Version ${release.version} supports React ${release.react} and Next.js ${release.next}, and includes TypeScript types.

## Install

1. Run \`npm install ${packageName}\`.
2. Import the stylesheet once in your root layout: \`import '${packageName}/sen-ui.css'\`.

Copy these from their source instead of installing them: ${fromSource.map(({ name }) => name).join(', ')}. Each page explains how.

## Docs

- [Getting started](${siteUrl}/docs): Installation, supported versions, license, TypeScript and Server Components.

## Components

${components.map(({ name, slug, description }) => `- [${name}](${siteUrl}/components/${slug}): ${description}`).join('\n')}

## Source

- [GitHub repository](${repoUrl}): Source code and license.
`

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
