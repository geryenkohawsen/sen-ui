import type { Metadata } from 'next'
import LandingPage from './LandingPage'

const title = 'Sen UI — React and Tailwind CSS components'
const description =
  'Explore Sen UI, an open-source component library for React and Tailwind CSS, with examples and source you can inspect.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://www.sen-ui.com/' },
  openGraph: {
    title,
    description,
    url: 'https://www.sen-ui.com/',
    type: 'website',
  },
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
}

export default function PageTop() {
  return <LandingPage />
}
