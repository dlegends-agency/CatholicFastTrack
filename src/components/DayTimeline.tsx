import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './DayTimeline.css'

const STAGE_DURATION = 5000

type Stage = {
  id: string
  label: string
  time: string
  progress: number
  color: string
  headline: string
  explanation: string
  tip: string
  icon: ReactNode
}

const stages: Stage[] = [
  {
    id: 'glucose',
    label: 'Glucose Burn',
    time: '0 – 12 h',
    progress: 0,
    color: '#a0663a',
    headline: 'Your body is burning sugar',
    explanation:
      'After your last meal, your body uses glucose from the bloodstream and glycogen stored in the liver and muscles. Insulin begins to fall as this easy fuel is used up.',
    tip: 'Offer the first hours in prayer. Most energy still comes from carbs at this stage.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    id: 'ketosis',
    label: 'Ketosis Start',
    time: '12 – 16 h',
    progress: 33.33,
    color: '#6b3fa0',
    headline: 'Fat burning begins to rise',
    explanation:
      'As glycogen runs lower, your body shifts toward fat for fuel. During Lent fasts and longer intentional fasts, this phase often arrives before autophagy fully activates.',
    tip: 'Stay occupied with Mass, work, or the Rosary. Hunger often softens in this window.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 12a9 9 0 1 1-9-9" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    ),
  },
  {
    id: 'autophagy',
    label: 'Autophagy Active',
    time: '18 – 24 h',
    progress: 66.66,
    color: '#c23b3b',
    headline: 'Cellular cleanup becomes active',
    explanation:
      'Autophagy is your body’s cleanup process. CatholicFastTrack estimates when it may begin for your profile — so you understand the healing side of your fast, not just the clock.',
    tip: 'Times are personalized estimates, not medical advice. Spiritual intention remains the heart of the fast.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v18M8 7c2-2 8-2 8 0s-6 2-8 0M8 17c2 2 8 2 8 0s-6-2-8 0" />
      </svg>
    ),
  },
  {
    id: 'deep',
    label: 'Deep Autophagy',
    time: '36 – 48 h',
    progress: 100,
    color: '#e8c4a8',
    headline: 'Deeper cellular renewal',
    explanation:
      'In extended fasts, autophagy may deepen. Break carefully with gratitude, prayer, and nourishing food — then begin again with clearer purpose on your next fast.',
    tip: 'Extended fasting should be approached wisely. Listen to your body and your doctor when needed.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2l2.2 6.8H21l-5.5 4 2.1 6.7L12 15.8 6.4 19.5 8.5 12.8 3 8.8h6.8L12 2z" />
      </svg>
    ),
  },
]

export default function DayTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const stage = stages[current]

  const goToStage = useCallback((index: number) => {
    setCurrent(index)
    setTimerKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % stages.length)
      setTimerKey((k) => k + 1)
    }, STAGE_DURATION)

    return () => clearTimeout(timer)
  }, [started, current, timerKey])

  return (
    <section
      ref={sectionRef}
      id="day-guide"
      className={`day-timeline${started ? ' day-timeline--started' : ''}`}
      aria-label="Catholic Fasting and Autophagy Timeline"
    >
      <div className="container">
        <ScrollReveal className="timeline-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M10.5 2h3v7.5H21v3h-7.5V21h-3v-8.5H3v-3h7.5V2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">Learn as you fast</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Autophagy Timeline Tracker"
          className="timeline-title timeline-header-title"
        />
        <ScrollReveal className="timeline-header" delay={100}>
          <p className="timeline-subtitle">
            Watch what happens inside your body at each stage of your fast
          </p>
        </ScrollReveal>

        <ScrollReveal className="timeline-panel" delay={100}>
          <div className="timeline-bar-wrap">
            <div className="timeline-bar-track">
              <div
                className="timeline-bar-fill"
                style={{ width: `${stage.progress}%` }}
              />
              <div
                className="timeline-bar-thumb"
                style={{ left: `${stage.progress}%` }}
              />
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`timeline-marker${i === current ? ' active' : ''}${i < current ? ' done' : ''}`}
                  style={{ left: `${s.progress}%` }}
                  onClick={() => goToStage(i)}
                  aria-label={`Go to ${s.label}`}
                />
              ))}
            </div>
          </div>

          <div className="timeline-stages">
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`timeline-stage${i === current ? ' timeline-stage--active' : ''}${i < current ? ' timeline-stage--done' : ''}`}
                onClick={() => goToStage(i)}
                style={{ '--stage-color': s.color } as CSSProperties}
              >
                <div className="timeline-stage-icon">{s.icon}</div>
                <span className="timeline-stage-label">{s.label}</span>
                <span className="timeline-stage-time">{s.time}</span>
              </button>
            ))}
          </div>

          <div className="timeline-explainer" key={stage.id}>
            <div
              className="timeline-explainer-glow"
              style={{ background: stage.color }}
            />
            <div className="timeline-explainer-inner">
              <div
                className="timeline-explainer-icon"
                style={{ color: stage.color, background: `${stage.color}22` }}
              >
                {stage.icon}
              </div>
              <div className="timeline-explainer-body">
                <div className="timeline-explainer-meta">
                  <span className="timeline-explainer-badge">{stage.label}</span>
                  <span className="timeline-explainer-time">{stage.time}</span>
                </div>
                <h3 className="timeline-explainer-headline">{stage.headline}</h3>
                <p className="timeline-explainer-text">{stage.explanation}</p>
                <p className="timeline-explainer-tip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  {stage.tip}
                </p>
              </div>
            </div>

            <div className="timeline-timer" key={timerKey}>
              <div className="timeline-timer-fill" />
            </div>
          </div>

          <p className="timeline-hint">
            Auto-advances every 5 seconds · Tap a stage to jump ·{' '}
            <Link to="/autophagy-calculator" style={{ textDecoration: 'underline' }}>
              Try the Autophagy Calculator
            </Link>{' '}
            ·{' '}
            <Link to="/catholic-fasting-rules" style={{ textDecoration: 'underline' }}>
              Read Catholic Fasting Rules
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
