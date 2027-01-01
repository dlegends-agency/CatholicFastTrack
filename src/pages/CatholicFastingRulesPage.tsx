import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { pageMeta } from '../data/pageMeta'
import { catholicFastingRulesSchema } from '../data/schema'
import './AutophagyCalculatorPage.css'
import './CatholicFastingRulesPage.css'

export default function CatholicFastingRulesPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.catholicFastingRules.title}
        description={pageMeta.catholicFastingRules.description}
        path={pageMeta.catholicFastingRules.path}
        jsonLd={catholicFastingRulesSchema()}
      />
      <Header />
      <main className="calc-page">
        <section className="calc-hero">
          <div className="container calc-hero-inner">
            <span className="calc-kicker">Catholic Discipline &amp; Fasting Guide</span>
            <h1>Catholic Fasting Rules for Lent &amp; Fridays (Plus How Autophagy Fits)</h1>
            <p className="calc-snippet">
              Under Roman Catholic discipline in the United States, fasting on Ash Wednesday
              and Good Friday for ages 18 through 59 means eating one full meal plus up to
              two smaller meals that together do not equal a full meal, while abstinence means
              eating no flesh meat on Ash Wednesday, Good Friday, and all Fridays of Lent for
              Catholics age 14 and older. This guide is for educational and spiritual planning
              only, is not medical advice, and does not replace your diocese&apos;s local norms
              or your pastor&apos;s guidance.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="calc-story">
            <p>
              You are probably thinking this is going to be either another dry legalistic
              checklist that makes faith feel cold, or another internet diet pitch trying to
              slap a rosary onto a wellness trend.
            </p>
            <p>
              So if you already know the basic rules on paper, why does keeping them on a
              real Friday afternoon still feel like an uphill fight? And guess what: most
              Catholics who stumble halfway through Lent are not lacking love for God. They
              are trying to white-knuckle a spiritual vow without a clear, human rhythm.
            </p>
            <p>
              It seems like the hardest part is not even the hunger. It is making a sincere
              promise to God on Wednesday morning, breaking it alone by Friday afternoon, and
              carrying that quiet, nagging guilt into Sunday Mass instead of peace.
            </p>
            <p>
              You do not need another extreme willpower stunt. You need to walk in step with
              what the Church actually asks, and reclaim the quiet strength of someone who
              finishes a promise made to God alongside the wider Catholic family keeping the
              same day.
            </p>
            <p>In the next few minutes, you will see:</p>
            <ul>
              <li>
                <strong>Exact Church rules in plain English:</strong> how to tell what counts
                as one full meal, two smaller meals, and valid exemptions without
                second-guessing your conscience.
              </li>
              <li>
                <strong>Where autophagy actually fits:</strong> why the Church&apos;s
                traditional fasting rhythm quietly lines up with your body&apos;s cellular
                cleanup clock without turning prayer into a science experiment.
              </li>
              <li>
                <strong>A repeatable Friday plan:</strong> how to walk into your next Friday
                or Ash Wednesday with calm structure so your body and prayer life pull in the
                same direction.
              </li>
            </ul>

            <p>
              Picture 3:15 PM on a Lenten Friday. You hear the low fluorescent hum of the room
              and the clock ticking toward five, while the smell of someone else&apos;s warm
              lunch drifts down the hall. Your stomach gives a sharp, hollow pull, your mouth
              tastes dry and stale from black coffee, and you stare at your screen trying to
              decide if grabbing a handful of crackers ruins the whole day. Then a stressful
              afternoon hits, you give in without thinking, and by bedtime you are staring at
              the ceiling under that heavy, familiar weight, frustrated that you broke another
              promise alone.
            </p>
            <p>
              Here&apos;s the good news: it is not your fault that guesswork and scattered
              snacks wore you down, though it is your responsibility now that you can see the
              whole map. You were not weak. Your plan was vague. When your schedule, your
              appetite, and your prayer life pull in three different directions, raw willpower
              always breaks first.
            </p>
            <p className="calc-bang">Structure sets you free.</p>
            <p>
              In a moment, we will look at the biological shift that starts unfolding around
              hour 12 to 18 of a clean fast, and why the Church&apos;s ancient discipline worked
              with human design centuries before modern labs named the process. When you{' '}
              <em className="ec">claim that calm structure</em> before Friday arrives, your
              body and your prayer finally pull in the same direction.
            </p>

            <h2>Catholic Fasting &amp; Abstinence Rules at a Glance</h2>
            <div
              className="rules-table-wrap"
              tabIndex={0}
              role="region"
              aria-label="Catholic fasting and abstinence rules table"
            >
              <table className="rules-table">
                <thead>
                  <tr>
                    <th>Day / Season</th>
                    <th>Rule</th>
                    <th>Ages Bound (Latin Rite, US)</th>
                    <th>What It Means</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ash Wednesday &amp; Good Friday</td>
                    <td>Fasting &amp; Abstinence</td>
                    <td>Fasting: 18–59 · Abstinence: 14+</td>
                    <td>
                      One full meal, up to two smaller meals that together do not equal a full
                      meal, no eating between meals, and no flesh meat.
                    </td>
                  </tr>
                  <tr>
                    <td>Fridays of Lent</td>
                    <td>Abstinence</td>
                    <td>14 and older</td>
                    <td>
                      No flesh meat (beef, pork, poultry, lamb, or meat broths). Fish,
                      shellfish, eggs, dairy, grains, and vegetables are permitted.
                    </td>
                  </tr>
                  <tr>
                    <td>Fridays Outside Lent (US)</td>
                    <td>Abstinence or Substituted Penance</td>
                    <td>14 and older (USCCB norms)</td>
                    <td>
                      Refrain from meat, or substitute another concrete act of penance, prayer,
                      or charity unless a Solemnity falls on that Friday.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>1. Days of Fasting (Ages 18–59): Ash Wednesday &amp; Good Friday</h3>
            <ul>
              <li>
                <strong>Who it binds:</strong> Latin-rite Catholics from their 18th birthday
                until the beginning of their 60th year (commonly summarized as ages 18
                through 59).
              </li>
              <li>
                <strong>What it means:</strong> Eat one full, normal meal, plus up to two
                smaller meals that together do not equal a full meal.
              </li>
              <li>
                <strong>Between meals:</strong> No solid food between meals. Water, plain
                black coffee, and unsweetened tea do not break the ecclesiastical fast, and
                medically necessary liquids or food never violate the Church&apos;s intent.
              </li>
            </ul>

            <h3>2. Days of Abstinence (Age 14+): Ash Wednesday, Good Friday &amp; Lenten Fridays</h3>
            <p>
              Abstinence applies to Catholics age 14 and older. It means refraining from flesh
              meat (beef, pork, poultry, lamb, game, and soups or gravies made from meat).
              Fish, shellfish, eggs, dairy, grains, vegetables, and fruit remain permitted.
            </p>
            <p>
              Don&apos;t <em className="ec">invent harsher rules</em> than the Church actually
              asks when simple obedience already carries real grace.
            </p>

            <h3>3. The USCCB Friday Note &amp; Valid Exemptions</h3>
            <p>
              Under the U.S. Conference of Catholic Bishops&apos; Pastoral Statement on Penance
              and Abstinence, every Friday of the year remains a day of penance honoring
              Christ&apos;s Passion. Outside Lent, U.S. Catholics are encouraged to abstain from
              meat or substitute another concrete act of penance, prayer, or charity (lifted
              when a Solemnity falls on Friday).
            </p>
            <p>
              Canon law and pastoral care also excuse anyone for whom fasting or abstinence
              would cause harm or unreasonable hardship, including:
            </p>
            <ul>
              <li>Illness, chronic conditions (such as diabetes), or eating-disorder recovery</li>
              <li>Pregnancy and nursing mothers</li>
              <li>Heavy physical labor requiring full nourishment for safety</li>
              <li>Children under 14 and adults 60 and older (exempt from mandatory fasting)</li>
            </ul>
            <p>
              Never jeopardize your health to prove devotion. Consult your doctor for medical
              questions and your pastor or diocese for local pastoral guidance. I wonder if
              you&apos;ll <em className="ec">notice the quiet steadiness</em> that settles in
              once you stop guessing and follow the Church&apos;s actual wisdom.
            </p>

            <h2>How Autophagy Fits Alongside Catholic Fasting</h2>
            <p>
              Remember that biological shift we opened with? First, keep the order straight:
              Catholic fasting is spiritual penance offered out of love for God and solidarity
              with the poor. Autophagy is a secondary biological process, never the point of
              Ash Wednesday or Good Friday.
            </p>
            <p>
              Yet many people struggle on fast days because grazing on small snacks spikes
              blood sugar and triggers crashes. When you keep your fast clean between defined
              meals with water, black coffee, or plain tea, your body moves calmly through
              estimated metabolic stages:
            </p>
            <ul>
              <li>
                <strong>0–12 hours (Glucose Burn):</strong> Your body uses meal glucose and
                glycogen while insulin begins settling.
              </li>
              <li>
                <strong>12–16 hours (Ketosis Start):</strong> Glycogen runs lower and fat
                burning rises, often bringing steadier mental clarity when hydrated.
              </li>
              <li>
                <strong>18–24 hours (Autophagy Active):</strong> In longer clean fasts,
                cellular maintenance and recycling pathways are estimated to become more
                active.
              </li>
            </ul>
            <p>
              On Ash Wednesday or Good Friday, some healthy adults bridge 16 to 20 hours from
              dinner the night before to one modest meal, while others peacefully take the one
              or two smaller meals the Church permits. Church obedience and physical health
              always outrank any fasting clock. Some Catholics{' '}
              <em className="ec">find a deeper stillness</em> the very first Friday they pair
              meatless simplicity with a clear meal window and prayer intention.
            </p>

            <h2>Your Simple 3-Step Friday &amp; Lent Rhythm</h2>
            <ol>
              <li>
                <strong>Decide the night before:</strong> Pick your meal plan and prayer
                intention before Friday morning starts, or preview your window with our{' '}
                <Link to="/autophagy-calculator">Catholic Autophagy Fasting Calculator</Link>.
              </li>
              <li>
                <strong>Anchor hunger to prayer:</strong> Let every hollow tug in your
                stomach act like a parish bell calling you to a short Hail Mary or offering.
              </li>
              <li>
                <strong>Break the fast with gratitude:</strong> Sit down to dinner present to
                your family, eating modestly rather than swinging from deprivation to excess.
              </li>
            </ol>
            <p>
              Can you picture yourself ready to <em className="ec">finish this Lent strong</em>{' '}
              with a clear mind and a peaceful heart at dinner?
            </p>

            <div className="calc-cta-box">
              <h2>Pair Church Rhythm With Clear Tracking</h2>
              <p>
                Would it be crazy to <em className="ec">build one steady Friday</em> starting
                this week, letting Catholic FastTrack hold your prayer intention and estimated
                autophagy timeline while you keep your eyes on Christ instead of the clock?
              </p>
              <StoreBadges />
              <div className="calc-links">
                <Link to="/autophagy-calculator">
                  Try the Free Autophagy Fasting Calculator
                </Link>
                <Link to="/zero-alternative">
                  Catholic Alternative to the Zero Fasting App
                </Link>
                <Link to="/blog/autophagy-during-lent">What Autophagy Means During Lent</Link>
                <Link to="/blog/friday-fasting-rhythm">Building a Friday Fasting Rhythm</Link>
                <Link to="/blog/prayer-intention-while-fasting">
                  Prayer Intentions While You Fast
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
