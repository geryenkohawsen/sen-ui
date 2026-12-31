import type { MetadataRoute } from 'next'

// Add new pages here. /blocks is left out while it is a work in progress.
const paths = [
  '/',
  '/docs',
  '/components',
  '/components/button',
  '/components/checkbox',
  '/components/code',
  '/components/header',
  '/components/icon',
  '/components/radio',
  '/components/spinner',
  '/components/table',
  '/components/typography',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://www.sen-ui.com${path}` }))
}
