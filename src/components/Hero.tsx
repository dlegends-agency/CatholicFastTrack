import StoreBadges from './StoreBadges'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/catholic-hero-bg.png?v=cathedral"
          alt=""
          className="hero-bg-image"
        />
        <div className="hero-bg-shade" />
        <div className="hero-stained-glass" />
        <div className="hero-pattern" />
      </div>

      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-glow hero-glow-3" />
        <div className="hero-light-rays" />
        <svg className="hero-cross" viewBox="0 0 64 64" fill="none">
          <path
            d="M28 8h8v16h16v8H36v24h-8V32H12v-8h16V8z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-ornament" aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M10.5 2h3v7.5H21v3h-7.5V21h-3v-8.5H3v-3h7.5V2z" />
          </svg>
          <span />
        </div>
        <h1 className="hero-title">
          Know when autophagy starts.
          <span className="hero-title-accent"> Fast with purpose.</span>
        </h1>
        <p className="hero-subtitle">
          A Catholic fasting tracker focused on cellular healing — for Lent,
          Fridays, and intentional fasts offered with prayer.
        </p>
        <div className="hero-actions">
          <StoreBadges />
        </div>
      </div>

      <div className="hero-phones-clip">
        <img
          src="/images/hero-phones.png"
          alt="Catholic FastTrack app screens showing home, autophagy calculator, and spiritual fasting guidance"
          className="hero-phones-image"
        />
      </div>
    </section>
  )
}
