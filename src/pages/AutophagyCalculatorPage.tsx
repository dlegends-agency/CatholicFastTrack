import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { pageMeta } from '../data/pageMeta'
import { autophagyCalculatorSchema } from '../data/schema'
import './AutophagyCalculatorPage.css'

type ActivityLevel = 'light' | 'moderate' | 'active'
type ExperienceLevel = 'beginner' | 'regular' | 'experienced'

const DURATION_PRESETS = [
  { hours: 12, label: '12:12 Gentle' },
  { hours: 14, label: '14:10 Start' },
  { hours: 16, label: '16:8 Daily' },
  { hours: 18, label: '18:6 Autophagy' },
  { hours: 20, label: '20:4 Deep' },
  { hours: 24, label: '24h Full Fast' },
  { hours: 36, label: '36h Extended' },
]

const INTENTION_PRESETS = [
  'Family & loved ones',
  'Gratitude & repentance',
  'Someone who needs healing',
  'Lenten or Friday penance',
]

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

function defaultStartTime(): string {
  // Deterministic SSR-safe default ("Yesterday 20:00" relative to a fixed anchor, updated on mount only if needed)
  return '20:00'
}

function formatClockFromOffset(startTimeHHMM: string, offsetHours: number): string {
  const [hhRaw, mmRaw] = startTimeHHMM.split(':')
  const hh = Number(hhRaw) || 20
  const mm = Number(mmRaw) || 0
  const totalMinutes = hh * 60 + mm + Math.round(offsetHours * 60)
  const dayShift = Math.floor(totalMinutes / 1440)
  const minsInDay = ((totalMinutes % 1440) + 1440) % 1440
  const h24 = Math.floor(minsInDay / 60)
  const m = minsInDay % 60
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  const dayLabel = dayShift === 0 ? 'Day 1' : dayShift === 1 ? 'Day 2' : `Day ${dayShift + 1}`
  return `${dayLabel}, ${h12}:${pad2(m)} ${period}`
}

export default function AutophagyCalculatorPage() {
  const [lastMealTime, setLastMealTime] = useState(defaultStartTime)
  const [targetHours, setTargetHours] = useState(18)
  const [activity, setActivity] = useState<ActivityLevel>('moderate')
  const [experience, setExperience] = useState<ExperienceLevel>('regular')
  const [intention, setIntention] = useState(INTENTION_PRESETS[0])

  const estimate = useMemo(() => {
    const activityShift = activity === 'active' ? -1.5 : activity === 'light' ? 1 : 0
    const expShift = experience === 'experienced' ? -1 : experience === 'beginner' ? 1 : 0
    const shift = activityShift + expShift

    const ketosisHour = Math.max(10, Math.round((12 + shift) * 10) / 10)
    const autophagyHour = Math.max(15, Math.round((18 + shift) * 10) / 10)
    const deepHour = Math.max(30, Math.round((36 + shift) * 10) / 10)

    return {
      ketosisHour,
      autophagyHour,
      deepHour,
      ketosisClock: formatClockFromOffset(lastMealTime, ketosisHour),
      autophagyClock: formatClockFromOffset(lastMealTime, autophagyHour),
      finishClock: formatClockFromOffset(lastMealTime, targetHours),
      reachesAutophagy: targetHours >= autophagyHour,
      stages: [
        {
          name: 'Glucose Burn',
          note: 'Using meal glucose and liver glycogen as insulin settles',
          start: 0,
          end: ketosisHour,
          color: '#a0663a',
        },
        {
          name: 'Ketosis Start',
          note: 'Shifting toward fat fuel as glycogen stores run low',
          start: ketosisHour,
          end: autophagyHour,
          color: '#6b3fa0',
        },
        {
          name: 'Autophagy Active',
          note: 'Estimated window where cellular cleanup becomes active',
          start: autophagyHour,
          end: deepHour,
          color: '#c23b3b',
        },
        {
          name: 'Deep Autophagy',
          note: 'Extended renewal phase for longer fasts (with medical wisdom)',
          start: deepHour,
          end: Math.max(48, targetHours),
          color: '#e8c4a8',
        },
      ],
    }
  }, [lastMealTime, targetHours, activity, experience])

  return (
    <>
      <PageMeta
        title={pageMeta.autophagyCalculator.title}
        description={pageMeta.autophagyCalculator.description}
        path={pageMeta.autophagyCalculator.path}
        jsonLd={autophagyCalculatorSchema()}
      />
      <Header />
      <main className="calc-page">
        <section className="calc-hero">
          <div className="container calc-hero-inner">
            <span className="calc-kicker">Free Catholic Fasting Tool</span>
            <h1>Catholic Autophagy Fasting Calculator</h1>
            <p className="calc-snippet">
              In most healthy adults, ketosis generally starts around 12 to 16 hours of
              fasting as glycogen depletes and insulin settles, with autophagy becoming more
              active around 18 to 24 hours. Enter your last meal time and chosen fast length
              below to estimate when each stage may start for educational guidance, paired
              with a prayer intention.
            </p>
          </div>
        </section>

        <section className="calc-tool-section">
          <div className="container calc-grid">
            <div className="calc-card">
              <h2>Plan Your Fast</h2>
              <p className="calc-card-sub">
                Works instantly with no signup. Adjust your details to preview your timeline.
              </p>

              <div className="calc-field">
                <label htmlFor="last-meal-time">Time of last meal (Day 1)</label>
                <input
                  id="last-meal-time"
                  type="time"
                  value={lastMealTime}
                  onChange={(e) => setLastMealTime(e.target.value || '20:00')}
                />
              </div>

              <div className="calc-field">
                <label>Target fasting window</label>
                <div className="calc-preset-row">
                  {DURATION_PRESETS.map((preset) => (
                    <button
                      key={preset.hours}
                      type="button"
                      className={`calc-preset-btn${targetHours === preset.hours ? ' is-active' : ''}`}
                      onClick={() => setTargetHours(preset.hours)}
                      aria-pressed={targetHours === preset.hours}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-field">
                <label htmlFor="activity-select">Daily movement level</label>
                <select
                  id="activity-select"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as ActivityLevel)}
                >
                  <option value="light">Light (desk work, minimal movement)</option>
                  <option value="moderate">Moderate (daily walking or active errands)</option>
                  <option value="active">Active (regular exercise depletes glycogen faster)</option>
                </select>
              </div>

              <div className="calc-field">
                <label htmlFor="experience-select">Fasting experience</label>
                <select
                  id="experience-select"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value as ExperienceLevel)}
                >
                  <option value="beginner">Beginner (starting 12:12 or 14:10)</option>
                  <option value="regular">Regular (Lent or Friday faster)</option>
                  <option value="experienced">Experienced (18:6+ accustomed faster)</option>
                </select>
              </div>

              <div className="calc-field">
                <label htmlFor="prayer-intention">Prayer intention for this fast (stays in your browser)</label>
                <input
                  id="prayer-intention"
                  type="text"
                  value={intention}
                  onChange={(e) => setIntention(e.target.value)}
                  placeholder="Who or what are you offering this fast for?"
                />
                <div className="calc-preset-row">
                  {INTENTION_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`calc-preset-btn${intention === preset ? ' is-active' : ''}`}
                      onClick={() => setIntention(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="calc-card" aria-live="polite">
              <h2>Your Estimated Autophagy Timeline</h2>
              <p className="calc-card-sub">
                Offering: <strong>{intention || 'Personal intention'}</strong>
              </p>

              <div className="calc-summary-grid">
                <div className="calc-stat">
                  <span className="calc-stat-label">Estimated Ketosis Start</span>
                  <span className="calc-stat-value">
                    ~{estimate.ketosisHour}h ({estimate.ketosisClock})
                  </span>
                </div>
                <div className="calc-stat">
                  <span className="calc-stat-label">Estimated Autophagy Active</span>
                  <span className="calc-stat-value">
                    ~{estimate.autophagyHour}h ({estimate.autophagyClock})
                  </span>
                </div>
                <div className="calc-stat">
                  <span className="calc-stat-label">Fast Completes</span>
                  <span className="calc-stat-value">
                    {targetHours}h ({estimate.finishClock})
                  </span>
                </div>
                <div className="calc-stat">
                  <span className="calc-stat-label">Autophagy Window Reached</span>
                  <span className="calc-stat-value">
                    {estimate.reachesAutophagy
                      ? `Yes (~${Math.max(0, Math.round((targetHours - estimate.autophagyHour) * 10) / 10)}h in zone)`
                      : `Stops ${Math.round((estimate.autophagyHour - targetHours) * 10) / 10}h before`}
                  </span>
                </div>
              </div>

              <div className="calc-stages">
                {estimate.stages.map((stage) => {
                  const reached = targetHours >= stage.start
                  return (
                    <div
                      key={stage.name}
                      className={`calc-stage-row${reached ? ' is-reached' : ''}`}
                    >
                      <div className="calc-stage-name">
                        <span
                          className="calc-stage-dot"
                          style={{ backgroundColor: stage.color }}
                          aria-hidden="true"
                        />
                        <div>
                          {stage.name}
                          <span className="calc-stage-note">{stage.note}</span>
                        </div>
                      </div>
                      <div className="calc-stage-window">
                        {stage.start}h – {stage.end}h
                        <span className="calc-stage-badge">
                          {reached ? 'In your plan' : 'Beyond target'}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="calc-disclaimer">
                <strong>Not medical advice:</strong> These stages are general educational
                estimates, not a diagnosis or clinical measurement. Talk to your doctor
                before starting or extending a fast, especially if you have a medical
                condition, take medication, or are pregnant or nursing. Always follow
                diocesan norms and pastoral guidance for Church obligations.
              </p>
            </div>
          </div>
        </section>

        <section className="container">
          <div className="calc-story">
            <h2>Why Most Fasting Timers Leave You Alone at 2:00 PM</h2>
            <p>
              So, let&apos;s talk about what actually happens when your morning resolve wears off.
            </p>
            <p>
              You are probably thinking this is just another sterile fasting timer: a cold
              progress ring counting minutes while you white-knuckle your way through another
              afternoon. And guess what? If a clock were all you needed, you wouldn&apos;t
              still be breaking the same quiet promise to God alone before dinner. There is one
              simple shift in the afternoon hours that turns pointless clock-watching into
              something you can actually offer up, and we will walk through what is happening
              inside your body in a moment. First, I wonder if you&apos;ll{' '}
              <em className="ec">keep that sacred promise</em> the next time afternoon hunger
              hits.
            </p>
            <p>Here is what this calculator and Catholic FastTrack are built to help you do:</p>
            <ul>
              <li>
                <strong>See the estimated hour</strong> your body shifts from burning your last
                meal to quiet cellular renewal.
              </li>
              <li>
                <strong>Pair every wave of hunger</strong> with a real Catholic prayer intention
                instead of a blank countdown screen.
              </li>
              <li>
                <strong>Finish the fast you promised God</strong>, standing steady in your
                faith without wondering if the ache even counts.
              </li>
            </ul>

            <p>Picture 2:00 PM on an ordinary weekday.</p>
            <p>
              You are staring at the glowing clock on your screen, or the blank wall across
              your desk, while everyone else unwraps lunch. Your stomach lets out a low growl
              in the quiet room, and the clock ticks one slow second at a time. You take
              another sip of ice-cold water over a dry tongue, trying to ignore the hollow knot
              under your ribs and the smell of warm bread drifting down the hall.
            </p>
            <p>
              It isn&apos;t even the food you miss. It is the quiet sting of breaking a vow you
              whispered to God that morning, alone again, staring at the minutes, wondering if
              this hunger means anything at all. It feels like you are carrying the weight of
              another broken promise in your chest while everyone else seems to glide through
              their devotions without blinking.
            </p>
            <p>
              Your body isn&apos;t failing you. Your faith isn&apos;t either. You were simply
              fasting blind in the quiet, staring at empty minutes with nothing to anchor your
              heart.
            </p>
            <p className="calc-bang">Stop guessing in the dark.</p>

            <h2>Here&apos;s the Good News About What Happens Inside Your Body</h2>
            <p>
              Remember that shift we opened with? Once your stored glucose runs low and
              insulin settles, your body isn&apos;t just running on fumes. Around 12 to 16
              hours it transitions toward ketosis, and around 18 to 24 hours it is estimated to
              enter an active autophagy window where cells clear worn-out components and
              recycle what is damaged. When you{' '}
              <em className="ec">see what your body is repairing</em>, that quiet ache stops
              feeling empty.
            </p>
            <p>
              It is not your fault you felt stuck on a bare timer, but it is your
              responsibility now that you know what is actually happening inside you.
            </p>
            <p>
              That is why we built <strong>Catholic FastTrack</strong>, free to download on iOS
              and Android, to pair your personalized autophagy timeline (built from your age,
              weight, height, activity, and fasting experience) directly with Catholic prayer
              intentions. As you <em className="ec">offer every hour in prayer</em>, the hollow
              tug in your ribs stops feeling like failure and becomes a bell calling you back
              to God, like stepping out of noisy midday traffic into a quiet chapel.
            </p>
            <ol>
              <li>
                You look at the timeline and know why your body feels the shift, paying off the
                guesswork.
              </li>
              <li>
                You anchor that physical moment to a real prayer intention, so your sacrifice
                has direction, not just discomfort.
              </li>
              <li>
                You might find yourself ready to{' '}
                <em className="ec">hold steady until dinner</em> with a calm strength you
                haven&apos;t felt in months.
              </li>
            </ol>
            <p>
              Don&apos;t <em className="ec">quit on your intention</em> yet: let the timeline
              carry the math while you carry the prayer. Can you picture{' '}
              <em className="ec">finishing your fast in peace</em> instead of giving up alone
              at two o&apos;clock?
            </p>

            <div className="calc-cta-box">
              <h2>Take the Next Step With Catholic FastTrack</h2>
              <p>
                Would it be crazy to test your next fast in the calculator above, then grab
                Catholic FastTrack free on iOS and Android so every fasting hour unites what
                your body is repairing with the promise you made to God?
              </p>
              <StoreBadges />
              <div className="calc-links">
                <Link to="/catholic-fasting-rules">
                  Read Catholic Fasting Rules for Lent &amp; Fridays
                </Link>
                <Link to="/zero-alternative">
                  Catholic Alternative to the Zero Fasting App
                </Link>
                <Link to="/blog/reading-your-autophagy-timeline">
                  How to Read Your Autophagy Timeline
                </Link>
                <Link to="/blog/autophagy-during-lent">What Autophagy Means During Lent</Link>
              </div>
            </div>

            <h2>Frequently Asked Questions</h2>
            <h3>Are the autophagy calculator estimates medical advice?</h3>
            <p>
              No. The stages and timelines shown by the calculator are general educational
              estimates based on typical fasting physiology, not personalized medical advice.
              Always talk to your doctor before starting or changing a fasting routine,
              especially if you have a medical condition, take medication, or are pregnant or
              nursing.
            </p>

            <h3>How much do the calculator and Catholic FastTrack cost?</h3>
            <p>
              The autophagy calculator on catholicfasting.com is free with no signup, and
              Catholic FastTrack is free to download on iOS and Android (with optional
              in-app subscriptions managed through Apple or Google).
            </p>

            <h3>How is Catholic FastTrack different from a regular fasting timer?</h3>
            <p>
              A regular timer only counts hours. Catholic FastTrack pairs your personalized
              autophagy timeline and schedule generator (12:12 to 20:4) with Catholic prayer
              intentions, hydration goals, and Lent and Friday rhythm.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
