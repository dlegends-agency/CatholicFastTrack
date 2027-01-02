import { openCookieSettings } from './CookieBanner'
import { Link } from 'react-router-dom'
import './Footer.css'

const footerLinks = {
  app: [
    { label: 'Autophagy Calculator', to: '/autophagy-calculator' },
    { label: 'Fasting Tracker', href: '/#features' },
    { label: 'Autophagy Timeline', href: '/#day-guide' },
    { label: 'Download App', href: '/#download' },
  ],
  explore: [
    { label: 'Catholic Fasting Rules', to: '/catholic-fasting-rules' },
    { label: 'Zero App Alternative', to: '/zero-alternative' },
    { label: 'Why Us', href: '/#why-us' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Blog', to: '/blog' },
  ],
  support: [
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
}

type FooterLinkItem = { label: string; href?: string; to?: string }

function FooterLink({ link }: { link: FooterLinkItem }) {
  if (link.to) {
    return <Link to={link.to}>{link.label}</Link>
  }
  return <a href={link.href}>{link.label}</a>
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.85c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.9h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Catholic FastTrack</p>
        <p className="footer-tagline footer-tagline--sub">
          Catholic fasting tracker focused on autophagy — faith first, healing made visible.
        </p>

        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <img src="/logo.png" alt="Catholic FastTrack" />
            </Link>
          </div>

          <div className="footer-links">
            <div>
              <p className="footer-col-title">Get App</p>
              <ul>
                {footerLinks.app.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="footer-col-title">Explore</p>
              <ul>
                {footerLinks.explore.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="footer-col-title">Support</p>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a
              href="https://www.facebook.com/catholicfasttrack"
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Catholic FastTrack on Facebook"
            >
              <FacebookIcon />
            </a>
          </div>
          <p>
            <button type="button" className="footer-cookie-settings" onClick={openCookieSettings}>
              Cookie settings
            </button>
          </p>
          <p>&copy; {new Date().getFullYear()} Catholic FastTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
