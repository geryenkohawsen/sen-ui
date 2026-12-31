import type { Metadata } from 'next'
import { JsonLd } from './JsonLd'
import LandingPage from './LandingPage'
import { repoUrl, siteUrl } from './site'

const description =
  'Explore Sen UI, an open-source component library for React and Tailwind CSS, with examples and source you can inspect.'

export const metadata: Metadata = {
  title: 'Sen UI — React and Tailwind CSS components',
  description,
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
}

export default function PageTop() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${siteUrl}/#organization`,
              name: 'Sen UI',
              url: siteUrl,
              logo: `${siteUrl}/images/sen-ui-logo.png`,
              sameAs: [repoUrl],
            },
            {
              '@type': 'WebSite',
              '@id': `${siteUrl}/#website`,
              name: 'Sen UI',
              url: siteUrl,
              description,
              inLanguage: 'en',
              publisher: { '@id': `${siteUrl}/#organization` },
            },
          ],
        }}
      />
      <LandingPage />
    </>
  )
}
