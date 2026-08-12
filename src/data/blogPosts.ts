export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  image: string
  imageAlt: string
  content: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'autophagy-during-lent',
    title: 'What Autophagy Means During Lent',
    excerpt:
      'How cellular renewal fits with Lenten fasting — and why seeing your healing window can deepen both body and prayer.',
    date: 'August 1, 2026',
    category: 'Faith & Science',
    image: '/images/blog/autophagy-during-lent.png',
    imageAlt: 'Candlelight and a quiet chapel during Lent',
    content: [
      'Lent invites Catholics into fasting, prayer, and almsgiving. For many, the “why” of fasting is clear spiritually — but the body’s quiet work during those hours can feel mysterious.',
      'Autophagy is the body’s process of cleaning and renewing cells. When you go long enough without food, your system begins to recycle damaged components and make room for healthier function. Catholic FastTrack helps estimate when that window may begin for your body.',
      'Seeing that timeline does not replace Church teaching or medical advice. It simply makes the hidden side of fasting more visible, so your Lenten offering can be both intentional and informed.',
      'Try pairing your estimated autophagy hours with a short prayer: thanksgiving for the body God gave you, and an intention for someone who needs healing.',
    ],
  },
  {
    slug: 'friday-fasting-rhythm',
    title: 'Building a Friday Fasting Rhythm',
    excerpt:
      'Simple habits that help Catholics keep Friday abstinence and intermittent fasting without burnout.',
    date: 'July 18, 2026',
    category: 'Practice',
    image: '/images/blog/friday-fasting-rhythm.png',
    imageAlt: 'A simple Friday meal on a kitchen table',
    content: [
      'Friday fasting works best as a rhythm, not a heroic once-a-year sprint. Small, steady habits are easier to keep — and easier to offer with peace.',
      'Start with a clear window. Choose a start and end time you can realistically keep most weeks. Consistency beats intensity when you are building a lifelong Catholic practice.',
      'Prepare the day before. Decide what you will drink, when you will pray, and how you will break the fast gently. Friction is what usually breaks a Friday rhythm, not hunger alone.',
      'Use Catholic FastTrack to mark Friday as a recurring intention. When the day arrives, you already know your plan — and your prayer.',
    ],
  },
  {
    slug: 'prayer-intention-while-fasting',
    title: 'Prayer Intentions While You Fast',
    excerpt:
      'Pair your fasting hours with a clear spiritual intention so the clock serves something greater than willpower alone.',
    date: 'July 4, 2026',
    category: 'Spirituality',
    image: '/images/blog/prayer-intention-while-fasting.png',
    imageAlt: 'Rosary beads and a wooden cross on linen',
    content: [
      'A timer measures hours. An intention gives those hours meaning.',
      'Before you begin a fast, name one person, one virtue, or one need you are offering the sacrifice for. Write it in your prayer log so your mind has somewhere to return when hunger feels loud.',
      'Short prayers work well during fasting: a decade of the Rosary, a slow Our Father, or a simple “Jesus, I trust in You” when weakness rises.',
      'Catholic FastTrack keeps spiritual intention beside your fasting progress so body and prayer stay in the same conversation.',
    ],
  },
  {
    slug: 'reading-your-autophagy-timeline',
    title: 'How to Read Your Autophagy Timeline',
    excerpt:
      'A calm walkthrough of what the tracker shows — from early fasting to peak cellular cleanup estimates.',
    date: 'June 22, 2026',
    category: 'App Guide',
    image: '/images/blog/reading-your-autophagy-timeline.png',
    imageAlt: 'Soft light suggesting a gentle progress timeline',
    content: [
      'Your autophagy timeline is an estimate based on your fasting window and profile details — not a medical diagnosis. Use it as a guide for awareness, not as pressure.',
      'Early hours often reflect glucose burn and the transition toward deeper metabolic change. Later windows estimate when autophagy becomes more active, then when it may peak.',
      'If a stage feels ambitious, adjust your plan. The goal is faithful, sustainable fasting — not racing a chart.',
      'Check the tips inside Catholic FastTrack as each stage approaches. Small reminders about water, rest, and prayer help you stay steady through the day.',
    ],
  },
  {
    slug: 'water-rest-during-fast',
    title: 'Water, Rest, and Gentle Movement During a Fast',
    excerpt:
      'Practical ways to care for your body while you fast — so sacrifice stays sustainable and peace stays intact.',
    date: 'June 8, 2026',
    category: 'Wellness',
    image: '/images/blog/water-rest-during-fast.png',
    imageAlt: 'A glass carafe of water with lemon in soft morning light',
    content: [
      'Fasting is not meant to crush you. Gentle care for the body supports a clearer mind for prayer.',
      'Drink water steadily. Many people feel worse from dehydration than from hunger itself. Keep a bottle nearby and sip through the day.',
      'Rest when you need to. A shorter walk, quieter evening, or earlier bedtime can turn a hard fast into a peaceful one.',
      'If you have health conditions, are pregnant, or feel unwell, stop and seek medical guidance. Faithful fasting includes wisdom.',
    ],
  },
  {
    slug: 'offering-your-fast',
    title: 'Offering Your Fast: From Timer to Sacrifice',
    excerpt:
      'How to turn tracked fasting hours into a conscious gift — united with Christ and offered for love.',
    date: 'May 25, 2026',
    category: 'Spirituality',
    image: '/images/blog/offering-your-fast.png',
    imageAlt: 'Warm stained-glass light in a quiet church',
    content: [
      'Tracking helps you see the hours. Offering transforms those hours into love.',
      'At the start of a fast, place it before God in a short prayer: “Lord, I offer this hunger with You.” At the end, give thanks — even if the day was imperfect.',
      'When temptation or irritability appears, return to your intention rather than fighting yourself with shame. Mercy is part of Catholic fasting.',
      'Catholic FastTrack exists so science and devotion can sit side by side: a clear timeline for the body, and a clear sacrifice for the soul.',
    ],
  },
]

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getRelatedPosts(slug: string, limit = 3) {
  return blogPosts.filter((post) => post.slug !== slug).slice(0, limit)
}
