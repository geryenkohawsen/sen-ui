import type { MetadataRoute } from 'next'
import { components } from './components/components'

// /blocks is left out while it is a work in progress.
const paths = [
  '/',
  '/docs',
  '/components',
  ...components.map(({ slug }) => `/components/${slug}`),
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://www.sen-ui.com${path}` }))
}
