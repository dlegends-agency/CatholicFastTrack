import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <p className="download-latin">Ad majorem Dei gloriam</p>
          <span className="section-label">Start tracking today</span>
          <h2 className="section-title">
            Download the app &amp; take the first step toward healthier fasting.
          </h2>
          <p className="section-subtitle">
            Get your personalized autophagy timeline, custom fasting plan, and
            spiritual intention tools — all in one Catholic fasting app.
          </p>
          <StoreBadges />
        </ScrollReveal>

        <ScrollReveal className="download-cta-phones" delay={150}>
          <img
            src="/images/download-devices.png"
            alt="Catholic FastTrack on phone and tablet showing the home screen with autophagy tracker"
            className="download-cta-image"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}
