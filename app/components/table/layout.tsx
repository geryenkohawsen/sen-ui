import { componentMetadata } from '../components'

// The table page is a client component, which can't export metadata.
export const metadata = componentMetadata('table')

export default function TableLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children
}
