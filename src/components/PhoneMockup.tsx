import './PhoneMockup.css'

type PhoneVariant = 'dashboard' | 'countdown' | 'intention'

export default function PhoneMockup({
  variant = 'dashboard',
  className = '',
}: {
  variant?: PhoneVariant
  className?: string
}) {
  return (
    <div className={`phone-mockup ${className}`}>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          {variant === 'countdown' ? (
            <div className="phone-countdown">
              <p className="screen-kicker">Lent · Day 12</p>
              <p className="screen-title">Fasting for</p>
              <strong className="countdown-time">16:42:10</strong>
              <div className="countdown-bar">
                <div className="countdown-bar-fill" />
              </div>
              <div className="countdown-meta">
                <span>Autophagy ~18h</span>
                <span>Break 6:30 PM</span>
              </div>
            </div>
          ) : variant === 'intention' ? (
            <div className="phone-prayers">
              <p className="screen-title">Today&apos;s Intention</p>
              {[
                ['Offer for', 'Family'],
                ['Fast type', '16:8'],
                ['Phase', 'Ketosis'],
                ['Prayer', 'Rosary'],
                ['Hydration', '2.1 L'],
              ].map(([name, value], index) => (
                <div
                  key={name}
                  className={`prayer-row${index === 2 ? ' prayer-row--next' : ''}`}
                >
                  <span>{name}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="phone-app">
              <p className="app-greeting">Peace be with you</p>
              <div className="app-card">
                <span className="app-card-label">Autophagy status</span>
                <strong>Active · 18h 20m</strong>
              </div>
              <ul className="app-menu">
                <li>Fasting tracker</li>
                <li>Autophagy timeline</li>
                <li>Lent & Friday plans</li>
                <li>Spiritual intention</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
