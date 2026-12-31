import { SenButton, SenHeader } from '@/src'

// Replace this with your own logo, such as '/logo.png' from your public folder.
const logo =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 60"%3E%3Ctext x="8" y="40" font-family="sans-serif" font-size="32" font-weight="700" fill="%233b82f6"%3ELogo%3C/text%3E%3C/svg%3E'

export default function HeaderExample() {
  return (
    <SenHeader
      logoSrc={logo}
      logoAlt="My site"
      links={[
        { label: 'Home', href: '/' },
        { label: 'Journal', href: '/journal' },
        { label: 'Studio', href: '/studio' },
      ]}
      actions={<SenButton>Sign In</SenButton>}
      className="bg-white dark:bg-gray-900"
    />
  )
}
