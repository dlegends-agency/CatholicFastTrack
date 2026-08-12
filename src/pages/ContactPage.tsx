import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { CONTACT_EMAIL } from '../data/site'
import { contactSchema } from '../data/schema'
import './LegalPage.css'
import './ContactPage.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    const subject = encodeURIComponent(`Catholic FastTrack inquiry from ${name || 'website visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setSubmitted(true)
    form.reset()
  }

  return (
    <>
      <PageMeta
        title={pageMeta.contact.title}
        description={pageMeta.contact.description}
        path={pageMeta.contact.path}
        jsonLd={contactSchema()}
      />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Contact Us</h1>
            <p className="legal-updated">
              We&apos;d love to hear from you — questions, feedback, or prayer intentions welcome.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <h2>Get in touch</h2>
              <p>
                Reach the Catholic FastTrack team for support, partnerships, or
                faith-and-fasting questions. We typically respond within a few business days.
              </p>

              <ul className="contact-channels">
                <li>
                  <span className="contact-channel-label">Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
                <li>
                  <span className="contact-channel-label">Facebook</span>
                  <a
                    href="https://www.facebook.com/catholicfasttrack"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    facebook.com/catholicfasttrack
                  </a>
                </li>
              </ul>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows={6}
                  placeholder="How can we help?"
                  required
                />
              </label>
              <button type="submit" className="contact-submit">
                Send message
              </button>
              {submitted && (
                <p className="contact-form-note">
                  Your email client should open with your message ready to send.
                </p>
              )}
            </form>
          </div>

          <p className="legal-back">
            <Link to="/">← Back to home</Link>
          </p>
        </section>
      </div>
      <Footer />
    </>
  )
}
