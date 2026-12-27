import Link from 'next/link'
import HomePlayground from './HomePlayground'
import styles from './home.module.css'

export default function LandingPage() {
  return (
    <>
      <main id="home-content" tabIndex={-1} className={styles.home}>
        <section
          aria-labelledby="home-heading"
          className={styles.hero}
          data-enter
        >
          <div className={styles.intro}>
            <h1 id="home-heading">
              React components <span>with room to adapt.</span>
            </h1>
            <p className={styles.lead}>
              Sen UI is an open-source library for React and Tailwind CSS.
              Explore the examples, inspect the source, and make it your own.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href="/components">
                Browse components
              </Link>
              <Link className={styles.secondary} href="/docs">
                Read the docs
              </Link>
            </div>
          </div>
          <HomePlayground />
        </section>
      </main>
      <footer className={styles.footer}>
        <a href="https://www.gery.jp/en">Sen UI by Geryenko Hawsen</a>
        <a href="https://github.com/geryenkohawsen/sen-ui">GitHub</a>
      </footer>
    </>
  )
}
