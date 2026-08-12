import ScrollReveal from './ScrollReveal'
import './HeroIntro.css'

export default function HeroIntro() {
  return (
    <section className="hero-intro section-dark">
      <div className="container hero-intro-grid">
        <ScrollReveal as="article" className="intro-card" delay={0}>
          <p className="intro-latin">What is autophagy?</p>
          <h2>Self-cleaning at the cellular level</h2>
          <p>
            Autophagy (from Greek <em>auto</em>, self, and <em>phagein</em>, to
            eat) is your body&apos;s natural process of clearing damaged cells and
            regenerating healthier ones.
          </p>
          <p>
            During fasting, autophagy activates as the body shifts from digesting
            food to repairing itself — one of the most powerful physical fruits of
            a well-kept fast.
          </p>
        </ScrollReveal>

        <ScrollReveal as="article" className="intro-about" delay={120}>
          <p className="intro-latin">Ora et labora</p>
          <h2>
            About <span className="intro-accent">Catholic FastTrack</span>
          </h2>
          <p>
            CatholicFastTrack is a fasting tracker built for Catholics who want
            spiritual intention and scientific clarity. See when autophagy likely
            begins in your body — personalized to your age, weight, and activity.
          </p>
          <p>
            Whether you are walking through Lent, keeping Friday abstinence, or
            offering a longer fast, every hour becomes more purposeful when you
            know what your body is doing.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
