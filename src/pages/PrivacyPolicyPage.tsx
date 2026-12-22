import AppDataDisclosure from '../components/AppDataDisclosure'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { webPageSchema } from '../data/schema'
import './LegalPage.css'

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.privacy.title}
        description={pageMeta.privacy.description}
        path={pageMeta.privacy.path}
        jsonLd={webPageSchema({
          path: pageMeta.privacy.path,
          name: 'Privacy Policy',
          description: pageMeta.privacy.description,
        })}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p className="legal-updated">Updated: December 22, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>
              This Privacy Policy describes how Catholic FastTrack (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
              or &ldquo;our&rdquo;) — a Catholic fasting tracker focused on autophagy —
              collects, uses, and protects information when you use our website and
              mobile applications.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect:</p>
            <ul>
              <li>Account details such as name and email address</li>
              <li>Profile data used for personalized autophagy estimates</li>
              <li>App usage data that helps us improve reliability and features</li>
            </ul>

            <h2>How We Use Information</h2>
            <p>
              We use information to provide fasting and autophagy timelines, send
              optional reminders you enable, improve the product, and communicate
              important service updates.
            </p>

            <AppDataDisclosure />

            <h2>Contact</h2>
            <p>
              Questions about this policy? Visit our{' '}
              <Link to="/contact">Contact Us</Link> page or reach us on{' '}
              <a
                href="https://www.facebook.com/catholicfasttrack"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              .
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
