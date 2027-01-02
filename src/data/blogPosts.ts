export type TextRun =
  | string
  | { ec: string }
  | { strong: string }
  | { link: { to: string; label: string } }

export type BlogBlock =
  | { type: 'p'; runs: TextRun[] }
  | { type: 'bang'; text: string }
  | { type: 'ul'; items: TextRun[][] }

export type BlogSection = {
  heading?: string
  blocks: BlogBlock[]
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  modifiedDate: string
  category: string
  image: string
  imageAlt: string
  leadAnswer: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'autophagy-during-lent',
    title: 'What Autophagy Means During Lent',
    excerpt:
      'How cellular renewal fits with Lenten fasting — and why seeing your healing window can deepen both body and prayer.',
    date: 'August 1, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'Faith & Science',
    image: '/images/blog/autophagy-during-lent.png',
    imageAlt: 'Candlelight and a quiet chapel during Lent',
    leadAnswer:
      'Autophagy during Lent is your body’s natural cellular cleanup process—recycling worn-out cell components when you go long enough without food—working quietly alongside the Catholic discipline of fasting, prayer, and almsgiving. Viewing an educational autophagy timeline helps make that hidden physical shift visible without turning Lent into a secular diet.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking that talking about cellular biology during Lent sounds like bringing a lab clipboard into a quiet chapel—or worse, reducing a sacred season to a wellness hack.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like the real ache every Ash Wednesday is not understanding the concept of fasting. It is making a sincere promise to God before the ashes even wash off your forehead, breaking that promise alone by the second Friday afternoon, and carrying that quiet, nagging guilt into Sunday Mass instead of peace.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Understanding what your body is actually built to do during a fast removes half the confusion that makes people quit in week two. In the next few minutes, you will see how Catholic fasting norms line up with the four educational stages of cellular renewal, why early Lenten headaches are often misread, and one simple habit inside Catholic FastTrack that keeps your sacrifice anchored in love rather than self-criticism.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture Friday of the second week of Lent. You hear the kettle click off in a quiet kitchen, smell someone else’s buttered toast cooling on the counter, feel a hollow pull under your ribs, and taste only stale morning coffee on your tongue. When you do not know whether your discomfort means you are failing or adjusting, every minute feels twice as long—and by evening, willpower caves.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: you do not have to choose between praying like a Catholic and understanding how God wired human biology. It is not your fault no one ever placed those two maps side by side, though it is your responsibility now that you can see them together.',
            ],
          },
          {
            type: 'bang',
            text: 'Grace heals the soul; fasting lets the body houseclean.',
          },
        ],
      },
      {
        heading: 'How Church Lenten Rules and Autophagy Fit Side by Side',
        blocks: [
          {
            type: 'p',
            runs: [
              'In the Latin Rite in the United States, Ash Wednesday and Good Friday oblige Catholics ages 18 through 59 to fast (one full meal plus up to two smaller meals that together do not equal a full meal), while Ash Wednesday, Good Friday, and all Lenten Fridays require meatless abstinence for ages 14 and older. You can review every rule and exemption in our ',
              { link: { to: '/catholic-fasting-rules', label: 'Catholic Fasting Rules for Lent & Fridays' } },
              ' guide.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Notice that Church law never commands dangerous extremes or starving through illness, pregnancy, nursing, or heavy manual labor. Yet when healthy Catholics simplify meals or practice an intentional fasting window between evening supper and midday the next day, the body transitions steadily through four educational stages tracked in ',
              { strong: 'Catholic FastTrack' },
              ':',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                { strong: '0–12 hours (Glucose Burn):' },
                ' Your body clears its most recent meal and runs primarily on stored glycogen.',
              ],
              [
                { strong: '12–16 hours (Ketosis Start):' },
                ' Insulin levels settle lower and your body begins shifting toward fat fuel.',
              ],
              [
                { strong: '18–24 hours (Autophagy Active):' },
                ' Cellular recycling signals rise as your digestive rest deepens.',
              ],
              [
                { strong: '36–48 hours (Deep Autophagy):' },
                ' Extended cleanup estimates for experienced fasters cleared by a doctor.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'Would it be crazy to let that quiet timeline encourage your discipline instead of letting an empty calorie app turn your Lent into macro math? As you ',
              { ec: 'picture keeping your Lenten vow' },
              ' all the way to Holy Week, seeing why hour 14 feels different from hour 4 helps you stay calm instead of panicking.',
            ],
          },
        ],
      },
      {
        heading: 'Keeping Prayer at the Center of Cellular Renewal',
        blocks: [
          {
            type: 'p',
            runs: [
              'Remember that simple habit we mentioned at the start? Inside Catholic FastTrack, every fasting timer begins with a ',
              { strong: 'Spiritual Intention' },
              '—a real person, parish need, or virtue you are offering the day for—alongside a personalized schedule (from gentle 12:12 up to 20:4) and hydration goals. That means you never open your phone to Protein Scores or weight-loss guilt; you see your prayer intention right beside your estimated healing window.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Before Ash Wednesday arrives, take sixty seconds to ',
              { ec: 'preview your personal fasting timeline' },
              ' in our free ',
              { link: { to: '/autophagy-calculator', label: 'Catholic Autophagy Fasting Calculator' } },
              ' (no signup needed). Pair those hours with our ',
              { link: { to: '/blog/prayer-intention-while-fasting', label: 'guide to prayer intentions while fasting' } },
              ', and when hunger taps your shoulder, ',
              { ec: 'offer that quiet moment' },
              ' in thanksgiving for the body God entrusted to you.',
            ],
          },
          {
            type: 'p',
            runs: [
              'If you are moving over from a secular diet timer, you can also see why Catholics make the switch in our ',
              { link: { to: '/zero-alternative', label: 'Catholic alternative to Zero comparison' } },
              '. Above all, listen to wisdom: ',
              { ec: 'protect your health first' },
              ' and talk to your doctor or pastor whenever medical questions or exemptions apply.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'friday-fasting-rhythm',
    title: 'Building a Friday Fasting Rhythm',
    excerpt:
      'Simple habits that help Catholics keep Friday abstinence and intermittent fasting without burnout.',
    date: 'July 18, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'Practice',
    image: '/images/blog/friday-fasting-rhythm.png',
    imageAlt: 'A simple Friday meal on a kitchen table',
    leadAnswer:
      'A sustainable Friday fasting rhythm starts by picking a repeatable fasting window (such as 12:12 or 16:8), planning simple meatless meals on Thursday evening, and attaching one clear prayer intention before the day begins. Consistency every week beats heroic once-a-year extremes that leave you burned out.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking Friday fasting is only realistic for monks, retirees, or people who never eat lunch with coworkers.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like the part that wears you down is not even missing meat or skipping a snack. It is waking up on Friday already rushing, scrambling for food at noon with zero plan, breaking the commitment you quietly hoped to keep, and feeling like you failed at something every faithful Catholic around you manages effortlessly.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Most broken Fridays happen on Thursday night, not Friday afternoon. In the next few minutes, you will learn how to pick a Friday window that fits real family and work life, the three-minute Thursday prep that removes decision fatigue, and the small anchor that keeps your Friday rhythm steady past Easter.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture Friday at 12:15 PM. You hear the office refrigerator door click shut, smell warm takeout bags passing your desk, feel your shoulders tighten as an unexpected meeting runs late, and taste nothing but dry air in your throat because you forgot to fill a water bottle. When there is no plan waiting for you, grabbing whatever sits within reach feels like survival.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: Friday penance was never meant to be a white-knuckle stunt. It is not your fault hectic mornings derailed good intentions, though it is your responsibility now that you have a rhythm that works with your real week.',
            ],
          },
          {
            type: 'bang',
            text: 'Fridays fail from friction, not weak faith.',
          },
        ],
      },
      {
        heading: 'Three Steps to a Repeatable Friday Rhythm',
        blocks: [
          {
            type: 'p',
            runs: [
              'Under U.S. bishops’ norms, Catholics abstain from flesh meat on Lenten Fridays (ages 14+) and preserve Fridays throughout the year as days of penance—either through meatless abstinence or another chosen act of self-denial, prayer, and charity (see ',
              { link: { to: '/catholic-fasting-rules', label: 'Catholic Fasting Rules for Lent & Fridays' } },
              '). To build a steady habit without burnout, keep three things fixed:',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                { strong: '1. Choose a sustainable schedule:' },
                ' If you are new to time-restricted fasting, start with a gentle 12:12 or 14:10 window in Catholic FastTrack’s Schedule Generator (which scales from 12:12 up to 20:4) instead of jumping straight into a 24-hour stretch.',
              ],
              [
                { strong: '2. Decide Thursday night:' },
                ' Pick your Friday breakfast or first meal, fill your water bottle, and know whether you will drink plain tea or black coffee so noon does not ambush you.',
              ],
              [
                { strong: '3. Fix your 3:00 PM pause:' },
                ' Remember the small anchor we promised earlier? Set a one-minute reminder at 3:00 PM—the traditional hour of Christ’s Passion—for water and one quiet Our Father, uniting your hunger with the wider Catholic family keeping Friday with you.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'Would it be crazy to test one simple 12:12 Friday this week instead of waiting for next Lent to start over? When you ',
              { ec: 'lock in Thursday night prep' },
              ', Friday morning stops feeling like a test of grit.',
            ],
          },
        ],
      },
      {
        heading: 'Connecting Friday Discipline With Cellular Timing',
        blocks: [
          {
            type: 'p',
            runs: [
              'Once a 12- or 14-hour Friday window feels calm, you can ',
              { ec: 'check your personal autophagy window' },
              ' on our free ',
              { link: { to: '/autophagy-calculator', label: 'Autophagy Calculator' } },
              ' to see where ketosis start (12–16 hours) or active autophagy (18–24 hours) may overlap for your profile—purely as an educational estimate. As you ',
              { ec: 'keep your Friday rhythm steady' },
              ', track hydration alongside your fast using tips from our ',
              { link: { to: '/blog/water-rest-during-fast', label: 'water and rest guide' } },
              '.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Above all, ',
              { ec: 'build the habit gently' },
              '. Inside Catholic FastTrack, you can mark Friday fasts with a recurring Spiritual Intention and use the Church Finder if you want to stop into a nearby parish before dinner. Keep peace first—and adjust whenever health, pregnancy, work, or pastoral guidance calls for mercy.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'prayer-intention-while-fasting',
    title: 'Prayer Intentions While You Fast',
    excerpt:
      'Pair your fasting hours with a clear spiritual intention so the clock serves something greater than willpower alone.',
    date: 'July 4, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'Spirituality',
    image: '/images/blog/prayer-intention-while-fasting.png',
    imageAlt: 'Rosary beads and a wooden cross on linen',
    leadAnswer:
      'Pairing a fasting window with a concrete prayer intention—naming one person, virtue, or family need before the timer starts—turns physical hunger into deliberate Christian prayer. Without an intention, a fasting clock quickly collapses into a willpower contest with yourself.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking adding a prayer intention to a fasting app is just a nice spiritual decoration on top of a regular timer.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like the loneliest moment of any fast happens right when hunger peaks and your mind starts bargaining: “Why am I even doing this today? Nobody notices, and skipping lunch will not fix anything.” That quiet emptiness is what makes people quit early—and then beat themselves up for lacking discipline.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Hunger is not the enemy of prayer; directionless hunger is. Over the next few minutes, you will see how naming a single intention changes what hour 14 feels like, three concrete prayers that fit inside a busy workday, and how Catholic FastTrack keeps your vow visible right beside your progress.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture a quiet Tuesday at 10:45 AM. The wooden rosary beads sit cool in your palm on your desk, sunlight catches the dust motes in the hallway, the distant hum of traffic rises outside the window, and your stomach tightens with an empty, sour ache. If your phone only shows a ticking countdown toward calories, that ache feels pointless. When the screen reminds you whose name you offered this fast for, every pang becomes a bell calling you back to love.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: you do not need eloquent speeches or an hour of silence to pray well while fasting. It is not your fault diet culture taught you to stare only at the clock, though it is your responsibility now that you know how to aim the hours.',
            ],
          },
          {
            type: 'bang',
            text: 'A timer counts hours; an intention turns them into grace.',
          },
        ],
      },
      {
        heading: 'How to Write an Intention That Holds Through Hunger',
        blocks: [
          {
            type: 'p',
            runs: [
              'Vague promises fade fast. Before you begin a fast, ',
              { ec: 'name one specific intention' },
              ' in plain words—the kind you would say to a close friend:',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                { strong: 'For one person by name:' },
                ' A parent’s healing, a child returning to the sacraments, or a friend carrying grief.',
              ],
              [
                { strong: 'For one concrete virtue:' },
                ' Patience at the dinner table, custody of your tongue at work, or peace in financial stress.',
              ],
              [
                { strong: 'For the Church and the forgotten:' },
                ' Your parish priest, vocations, or souls in purgatory.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'Would it be crazy to keep that single sentence written where you see it every time you check the clock? When hunger taps your shoulder, reply with one short breath prayer—a decade of the Rosary on a walk, a slow Our Father, or “Jesus, I trust in You.”',
            ],
          },
        ],
      },
      {
        heading: 'Keeping Body and Prayer on One Screen',
        blocks: [
          {
            type: 'p',
            runs: [
              'That is why Catholic FastTrack puts a ',
              { strong: 'Spiritual Intention' },
              ' field at the start of every fast—not buried in a generic notes tab, and not surrounded by secular weight-loss metrics. As you ',
              { ec: 'anchor your fast in prayer' },
              ', you can still view your personalized educational autophagy stages and hydration goals without losing sight of why you began.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Before your next Lenten or Friday fast, ',
              { ec: 'choose one person to pray for' },
              ', read how to finish well in ',
              { link: { to: '/blog/offering-your-fast', label: 'Offering Your Fast: From Timer to Sacrifice' } },
              ', or map your fasting window on our ',
              { link: { to: '/autophagy-calculator', label: 'Autophagy Calculator' } },
              '. Pair your sacrifice with the Church’s calendar in ',
              { link: { to: '/catholic-fasting-rules', label: 'Catholic Fasting Rules' } },
              ', and always treat fasting as a free offering guided by wisdom and medical common sense.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'reading-your-autophagy-timeline',
    title: 'How to Read Your Autophagy Timeline',
    excerpt:
      'A calm walkthrough of what the tracker shows — from early fasting to peak cellular cleanup estimates.',
    date: 'June 22, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'App Guide',
    image: '/images/blog/reading-your-autophagy-timeline.png',
    imageAlt: 'Soft light suggesting a gentle progress timeline',
    leadAnswer:
      'An autophagy timeline maps four educational fasting phases—Glucose Burn (0–12 hours), Ketosis Start (12–16 hours), Autophagy Active (18–24 hours), and Deep Autophagy (36–48 hours)—adjusted by your profile details as a general guide, not a medical test or guarantee.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking that if a chart says “Autophagy Active” at hour 18, stopping at hour 16 means the whole fast failed.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like the hidden trap with fasting trackers is perfectionism. You set out to grow in self-mastery and offer a prayerful fast, and suddenly you are staring at a bar on your phone feeling anxious, defeated, or tempted to push past your body’s warning signs just to hit the next badge.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Your body does not flip a light switch at an exact minute mark, and neither does grace. In the next few minutes, we will walk calmly through all four timeline stages shown in Catholic FastTrack, explain what your profile inputs actually adjust, and share one mindset rule that protects both your peace and your health.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture late afternoon on a 16-hour fast. Soft amber light slants across the table, you hear the low hum of the fridge, your eyes catch the 15-hour mark glowing on your screen, and a dry metallic taste sits at the back of your tongue. Instead of appreciating fourteen solid hours of steady discipline and prayer, a perfectionist mind whispers that two hours short equals zero.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: the timeline is a compass, not a courtroom. It is not your fault fitness apps trained people to obsess over streaks and badges, though it is your responsibility now that you know how to read the map wisely.',
            ],
          },
          {
            type: 'bang',
            text: 'Read the timeline for clarity, never for guilt.',
          },
        ],
      },
      {
        heading: 'The Four Stages on the Catholic FastTrack Timeline',
        blocks: [
          {
            type: 'p',
            runs: [
              'When you enter your fasting hours and profile details (age, weight, height, gender, activity level, and fasting experience) into the app or our free ',
              { link: { to: '/autophagy-calculator', label: 'Autophagy Calculator' } },
              ', Catholic FastTrack estimates your progression across four educational milestones:',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                { strong: '0–12 Hours — Glucose Burn:' },
                ' Your body processes your previous meal and uses circulating blood sugar and liver glycogen. Great for gentle 12:12 beginners building consistency.',
              ],
              [
                { strong: '12–16 Hours — Ketosis Start:' },
                ' Glycogen dips and your body gradually increases fat oxidation and early ketone signaling—often where 14:10 and 16:8 Catholic Friday fasts land.',
              ],
              [
                { strong: '18–24 Hours — Autophagy Active:' },
                ' Longer digestive rest encourages cellular housekeeping signals as insulin stays low.',
              ],
              [
                { strong: '36–48 Hours — Deep Autophagy:' },
                ' Extended fasting territory reserved only for experienced fasters in good health who have discussed longer fasts with a physician.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'Notice how Catholic FastTrack also pairs each stage with Gemini 2.5 Flash AI tips, hydration targets, and your Spiritual Intention. Would it be crazy to stop early if dizziness hits, give thanks for the hours you offered, and break gently?',
            ],
          },
        ],
      },
      {
        heading: 'How to Adjust Your Plan Without Losing Peace',
        blocks: [
          {
            type: 'p',
            runs: [
              'Remember that one mindset rule we promised? ',
              { strong: 'Faithful sustainability outranks any hour target.' },
              ' As you ',
              { ec: 'read your stages with calm patience' },
              ', use the Schedule Generator (12:12 to 20:4) to step down if sleep suffers, stress spikes, or family duties call.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Before choosing a deeper window, ',
              { ec: 'check your profile estimate' },
              ' on the ',
              { link: { to: '/autophagy-calculator', label: 'web Autophagy Calculator' } },
              ', review hydration basics in ',
              { link: { to: '/blog/water-rest-during-fast', label: 'Water, Rest, and Gentle Movement' } },
              ', and check ',
              { link: { to: '/catholic-fasting-rules', label: 'Catholic Fasting Rules' } },
              ' so you never confuse personal intermittent fasting windows with obligatory Church law. Always ',
              { ec: 'listen to your body and doctor' },
              '—timeline outputs are educational estimates only, never medical diagnosis or medical advice.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'water-rest-during-fast',
    title: 'Water, Rest, and Gentle Movement During a Fast',
    excerpt:
      'Practical ways to care for your body while you fast — so sacrifice stays sustainable and peace stays intact.',
    date: 'June 8, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'Wellness',
    image: '/images/blog/water-rest-during-fast.png',
    imageAlt: 'A glass carafe of water with lemon in soft morning light',
    leadAnswer:
      'Steady water intake, intentional rest, and light movement like walking keep a fast peaceful and sustainable, because many mid-fast headaches and irritability come from dehydration or poor sleep rather than hunger alone. Always stop and consult a physician if you feel unwell or have medical conditions.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking that taking care of your body—drinking water on schedule, slowing down, going to bed early—somehow cheats the sacrifice out of fasting.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like plenty of sincere Catholics secretly assume that if a fast does not leave you exhausted, foggy, and snapping at your family by 5:00 PM, it must not count. Then the headache hits, patience breaks at dinner, and you wonder why fasting feels like punishment instead of prayer.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Catholic asceticism has always condemned prideful self-harm while honoring prudence. In the next few minutes, you will see why dehydration mimics sharp hunger, three gentle ways to move and rest through a fast day, and the clear red flags that mean you should break your fast immediately.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture 4:00 PM on a busy workday. Morning light has faded to flat gray, a dull pressure tightens behind your eyes, your mouth tastes chalky and dry, and the clatter of dishes in the kitchen feels twice as loud as usual. Most people blame fasting for that misery when they have drunk barely two glasses of water since dawn and slept five hours the night before.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: prudence is a cardinal virtue, not an excuse. It is not your fault no one separated simple dehydration from true hunger pangs, though it is your responsibility now that you can care for the temple of the Holy Spirit wisely.',
            ],
          },
          {
            type: 'bang',
            text: 'Sacrifice clears the mind; dehydration only clouds it.',
          },
        ],
      },
      {
        heading: 'Three Quiet Anchors: Hydration, Movement, and Sleep',
        blocks: [
          {
            type: 'ul',
            items: [
              [
                { strong: 'Sip water steadily across the day:' },
                ' Do not chug a liter at night after running dry all morning. Catholic FastTrack includes a built-in Hydration Tracker tailored to your body and fast duration; during standard fasting windows, stick to plain water, black coffee, or plain tea unless your chosen fast allows more.',
              ],
              [
                { strong: 'Choose gentle movement over max effort:' },
                ' A 15-minute outdoor walk—maybe praying a decade of the Rosary—steadies mood and keeps your mind clear far better than pushing an exhausted high-intensity workout.',
              ],
              [
                { strong: 'Protect bedtime the night before:' },
                ' Going to bed thirty minutes earlier calms stress hormones that otherwise drive midday cravings.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'As you ',
              { ec: 'pace your water intake steadily' },
              ', notice how much calmer hour 14 feels compared to running on coffee alone. Would it be crazy to make water and an earlier bedtime part of your Lenten preparation?',
            ],
          },
        ],
      },
      {
        heading: 'Wisdom and Medical Boundaries Come First',
        blocks: [
          {
            type: 'p',
            runs: [
              'Christian fasting is never a dare. If you feel dizzy, faint, shaky, nauseated, or unwell—or if you are pregnant, nursing, a minor, recovering from illness or an eating disorder, or taking medications tied to meals—',
              { ec: 'stop your fast right away' },
              ' and seek qualified medical advice.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Catholic FastTrack gives educational estimates only, not medical advice, and Church law itself exempts the sick, pregnant, and nursing from fasting (see ',
              { link: { to: '/catholic-fasting-rules', label: 'Catholic Fasting Rules & Exemptions' } },
              '). When you are healthy and cleared to fast, ',
              { ec: 'build a gentler schedule' },
              ' using our ',
              { link: { to: '/autophagy-calculator', label: 'Autophagy Calculator' } },
              ' or learn how to anchor your day in ',
              { link: { to: '/blog/friday-fasting-rhythm', label: 'Building a Friday Fasting Rhythm' } },
              '.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'offering-your-fast',
    title: 'Offering Your Fast: From Timer to Sacrifice',
    excerpt:
      'How to turn tracked fasting hours into a conscious gift — united with Christ and offered for love.',
    date: 'May 25, 2026',
    modifiedDate: 'January 1, 2027',
    category: 'Spirituality',
    image: '/images/blog/offering-your-fast.png',
    imageAlt: 'Warm stained-glass light in a quiet church',
    leadAnswer:
      'You turn a tracked fast into a spiritual sacrifice by beginning with a conscious morning offering, returning gently to prayer when irritability rises, and closing with thanksgiving rather than perfectionist pride or shame. Catholic FastTrack keeps your Spiritual Intention alongside your fasting timeline so love stays ahead of numbers.',
    sections: [
      {
        blocks: [
          {
            type: 'p',
            runs: [
              'You are probably thinking that using a phone timer at all makes fasting mechanical—like trying to measure grace with a stopwatch.',
            ],
          },
          {
            type: 'p',
            runs: [
              'It seems like the real danger in tracking any spiritual practice is swinging between two traps: boasting quietly inside when you finish 18 hours, or drowning in shame when you break early at hour 13 and hiding from prayer for the rest of the week.',
            ],
          },
          {
            type: 'p',
            runs: [
              'And guess what? Neither pride nor shame comes from God. Over the next few minutes, you will see the difference between white-knuckle willpower and a quiet offering, the exact three-line prayer rhythm to bookend any fast, and how a simple tool like a church finder can close your fast in peace.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Picture the end of a long fast day. Warm amber and rose light spills across quiet wooden pews from stained glass high overhead, you hear the faint creak of the heavy sanctuary door behind you, smell lingering beeswax, feel cool stone under your fingers, and breathe in stillness after hours of noise. Everything inside you wants to know the day meant something—not just a streak number on a screen.',
            ],
          },
          {
            type: 'p',
            runs: [
              'Here’s the good news: perfection is not required for an offering to be real. It is not your fault modern apps turn everything into streaks and leaderboards, though it is your responsibility now that you can place love back at the front of the day.',
            ],
          },
          {
            type: 'bang',
            text: 'Fasting is never payment; it is love made concrete.',
          },
        ],
      },
      {
        heading: 'Begin, Return, and Close in Thanksgiving',
        blocks: [
          {
            type: 'p',
            runs: [
              'St. Augustine and Catholic tradition remind us that fasting without charity and prayer is just skipping dinner. To keep your heart soft from start to finish, ',
              { ec: 'practice this simple three-part offering' },
              ':',
            ],
          },
          {
            type: 'ul',
            items: [
              [
                { strong: '1. Begin with open hands:' },
                ' Before starting your timer, pray one sentence: “Lord, I offer this hunger for [person or need]; keep my pride small and my charity steady.”',
              ],
              [
                { strong: '2. Return without panic when irritable:' },
                ' If impatience flares mid-afternoon, treat it as an honest mirror—ask for mercy right there instead of spiraling into self-condemnation.',
              ],
              [
                { strong: '3. Close with gratitude, imperfect or complete:' },
                ' Whether you finished 12 hours or 20, thank God before eating and remember the poor through simple almsgiving.',
              ],
            ],
          },
          {
            type: 'p',
            runs: [
              'Would it be crazy to measure a fast by how patiently you spoke to the people at your dinner table rather than how hard you pushed the clock?',
            ],
          },
        ],
      },
      {
        heading: 'Closing the Loop: From Screen to Sanctuary',
        blocks: [
          {
            type: 'p',
            runs: [
              'Remember that closing thought from earlier? When you ',
              { ec: 'unite your timer with prayer' },
              ', Catholic FastTrack lets you attach a Spiritual Intention to every fast, view educational autophagy stages without weight-loss noise, and even use the built-in Church Finder (powered by Google Places and Directions) when you want to step into a nearby parish on your way home.',
            ],
          },
          {
            type: 'p',
            runs: [
              'As you ',
              { ec: 'step into your next fast with peace' },
              ', explore how ',
              { link: { to: '/blog/prayer-intention-while-fasting', label: 'prayer intentions guide your day' } },
              ', check Church norms on ',
              { link: { to: '/catholic-fasting-rules', label: 'Lent and Friday fasting rules' } },
              ', or preview your schedule on the ',
              { link: { to: '/autophagy-calculator', label: 'free Autophagy Calculator' } },
              '. Keep your eyes on Christ—and always treat health limits with prudence and medical guidance.',
            ],
          },
        ],
      },
    ],
  },
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(slug: string, limit = 3) {
  return blogPosts.filter((post) => post.slug !== slug).slice(0, limit)
}
