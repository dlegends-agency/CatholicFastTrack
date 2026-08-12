import type { ReactNode } from 'react'
import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './AppFeatures.css'

const features: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Fasting Tracker',
    description:
      'Track Lent, Fridays, and custom windows with precision timers, streaks, and calm daily check-ins.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v18M8 7c2-2 8-2 8 0s-6 2-8 0M8 17c2 2 8 2 8 0s-6-2-8 0" />
      </svg>
    ),
    title: 'Autophagy Calculator',
    description:
      'Enter your stats and get a personalized timeline showing when autophagy begins, peaks, and calories burned.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M10.5 2h3v7.5H21v3h-7.5V21h-3v-8.5H3v-3h7.5V2z" />
      </svg>
    ),
    title: 'Spiritual Intention',
    description:
      'Attach each fast to a prayer intention — family, penance, thanksgiving — so science never crowds out faith.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Schedule Generator',
    description:
      'Custom plans from 12:12 to 20:4 — built around your goals, experience, and liturgical season.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Autophagy Timeline',
    description:
      'A clear visual of glucose burn, ketosis, and autophagy phases as your Catholic fast progresses.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
    title: 'Hydration Tracker',
    description:
      'Stay properly hydrated during fasts with daily water goals tailored to your body and duration.',
  },
]

export default function AppFeatures() {
  return (
    <section id="features" className="app-features section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.5 2h3v7.5H21v3h-7.5V21h-3v-8.5H3v-3h7.5V2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">App Features</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Everything You Need to Fast Smarter"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            Powerful autophagy tools in a simple interface — built for Catholic
            fasting and deeper healing.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="features-grid" stagger={90}>
          {features.map((feature) => (
            <article key={feature.title} className="feature-card scroll-reveal-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
