import Link from 'next/link'
import HomePlayground from './HomePlayground'
import styles from './home.module.css'

const examples = [
  {
    title: 'Button',
    description: 'Actions, variants, and loading states.',
    href: '/components/button',
    symbol: '↵',
  },
  {
    title: 'Checkbox',
    description: 'A simple control for independent choices.',
    href: '/components/checkbox',
    symbol: '✓',
  },
  {
    title: 'Table',
    description: 'Readable layouts for structured data.',
    href: '/components/table',
    symbol: '▤',
  },
]

export default function LandingPage() {
  return (
    <div className={styles.page}>
      <main id="home-content" tabIndex={-1} className={styles.home}>
        <section aria-labelledby="home-heading" className={styles.hero}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>React + Tailwind CSS</p>
            <h1 id="home-heading">
              Make room <span>for better UI.</span>
            </h1>
            <p className={styles.lead}>
              Open-source components for React. Try them in the playground,
              inspect the source, and make them yours.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/components">
                Browse Components <span aria-hidden="true">↗</span>
              </Link>
              <Link className={styles.secondary} href="/docs">
                Read the Docs <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <HomePlayground />
        </section>

        <section
          className={styles.collection}
          aria-labelledby="collection-heading"
        >
          <h2 id="collection-heading">Explore the Library</h2>
          <ul className={styles.examples}>
            {examples.map(({ title, description, href, symbol }) => (
              <li key={href}>
                <Link href={href} className={styles.exampleLink}>
                  <span className={styles.exampleIcon} aria-hidden="true">
                    {symbol}
                  </span>
                  <span className={styles.exampleText}>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </span>
                  <span className={styles.exampleArrow} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className={styles.footer}>
        <a href="https://www.gery.jp/en">Sen UI by Geryenko Hawsen</a>
        <a href="https://github.com/geryenkohawsen/sen-ui">GitHub ↗</a>
      </footer>
    </div>
  )
}
