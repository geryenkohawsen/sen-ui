import type { MetadataRoute } from 'next'
import { components } from './components/components'
import { siteUrl } from './site'

// /blocks is left out while it is a work in progress.
const paths = [
  '/',
  '/docs',
  '/components',
  ...components.map(({ slug }) => `/components/${slug}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
