import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './WhyUs.css'

const reasons = [
  {
    stat: '2-in-1',
    statLabel: 'tracker',
    title: 'Faith + Autophagy',
    description:
      'Most apps track hours or spirituality alone. CatholicFastTrack shows when cellular healing may begin — while keeping prayer at the center.',
  },
  {
    stat: '18h+',
    statLabel: 'healing focus',
    title: 'Built Around Autophagy',
    description:
      'Know when glucose burn ends, ketosis starts, and autophagy becomes active — personalized to your body, not a generic timer.',
  },
  {
    stat: 'Lent',
    statLabel: '& Fridays',
    title: 'Catholic Rhythm',
    description:
      'Plans that fit Lent, Friday abstinence, and intentional fasts offered for a clear spiritual intention.',
  },
  {
    stat: '100%',
    statLabel: 'personalized',
    title: 'Your Body, Your Timeline',
    description:
      'Autophagy estimates adapt to your age, weight, and activity — so guidance feels relevant, not one-size-fits-all.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.5 2h3v7.5H21v3h-7.5V21h-3v-8.5H3v-3h7.5V2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">Why Us</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Why Catholic FastTrack?"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            The Catholic fasting tracker focused on when your body actually heals —
            not just when the timer runs out.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="why-grid" stagger={100}>
          {reasons.map((reason) => (
            <article key={reason.title} className="why-card scroll-reveal-item">
              <div className="why-stat">
                <strong>{reason.stat}</strong>
                <span>{reason.statLabel}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>

        <ScrollReveal className="why-cta" delay={200}>
          <a href="#download" className="btn btn-primary">
            Download Free App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
