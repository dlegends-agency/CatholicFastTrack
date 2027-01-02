import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import './LegalPage.css'

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.notFound.title}
        description={pageMeta.notFound.description}
        path={pageMeta.notFound.path}
        noindex
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Page not found</h1>
            <p className="legal-updated">
              The page you requested could not be found on Catholic FastTrack.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              Try one of these starting points to track a fast, estimate your autophagy
              window, or review Catholic fasting guidance:
            </p>
            <ul>
              <li>
                <Link to="/">Catholic FastTrack Home</Link>
              </li>
              <li>
                <Link to="/autophagy-calculator">Catholic Autophagy Fasting Calculator</Link>
              </li>
              <li>
                <Link to="/catholic-fasting-rules">
                  Catholic Fasting Rules for Lent &amp; Fridays
                </Link>
              </li>
              <li>
                <Link to="/zero-alternative">
                  Catholic Alternative to the Zero Fasting App
                </Link>
              </li>
              <li>
                <Link to="/blog">Catholic Fasting Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
