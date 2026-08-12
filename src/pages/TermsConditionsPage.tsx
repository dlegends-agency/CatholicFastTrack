import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import './LegalPage.css'

export default function TermsConditionsPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.terms.title}
        description={pageMeta.terms.description}
        path={pageMeta.terms.path}
        jsonLd={webPageSchema({
          path: pageMeta.terms.path,
          name: 'Terms & Conditions',
          description: pageMeta.terms.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-updated">Updated: August 5, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              By using Catholic FastTrack websites or apps, you agree to these Terms
              &amp; Conditions. If you do not agree, please do not use the service.
            </p>

            <h2>Use of the Service</h2>
            <p>
              Catholic FastTrack provides Catholic fasting tracking and autophagy
              estimates. Autophagy timelines are educational estimates, not medical
              advice. Always follow Church guidance for Lenten obligations and your
              doctor&apos;s advice for health.
            </p>

            <h2>Not Religious Authority</h2>
            <p>
              The app is a personal companion. It does not replace pastoral guidance,
              diocesan norms, or the teaching of the Church.
            </p>

            <h2>Accounts &amp; Conduct</h2>
            <p>
              You are responsible for activity under your account and for using the
              service lawfully and respectfully.
            </p>

            <h2>Changes</h2>
            <p>
              We may update these terms as the product evolves. Continued use after
              updates means you accept the revised terms.
            </p>

            <p className="legal-back">
              <Link to="/">← Back to home</Link>
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
