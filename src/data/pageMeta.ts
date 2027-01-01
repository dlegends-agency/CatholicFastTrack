import { SITE_URL } from './site'

export type PageMetaEntry = {
  title: string
  description: string
  path: string
  ogImage?: string
  noindex?: boolean
}

export const pageMeta = {
  home: {
    title: 'CatholicFastTrack – Catholic Fasting & Autophagy Tracker',
    description:
      'CatholicFastTrack – Catholic fasting tracker focused on autophagy. Track Lent, Fridays, and intentional fasts with personalized cellular healing timelines.',
    path: '/',
  },
  autophagyCalculator: {
    title: 'Catholic Autophagy Fasting Calculator | When Repair Starts',
    description:
      'Find out when autophagy starts with our educational calculator. As you pair your fast with prayer, see each fasting stage free on iOS and Android.',
    path: '/autophagy-calculator',
  },
  catholicFastingRules: {
    title: 'Catholic Fasting Rules for Lent, Fridays & Autophagy',
    description:
      'Ash Wednesday, Good Friday & Friday meatless rules plus autophagy timing. As you plan, keep your Lenten promise with calm peace. Not medical advice.',
    path: '/catholic-fasting-rules',
  },
  zeroAlternative: {
    title: 'Catholic Alternative to the Zero Fasting App | Catholic FastTrack',
    description:
      'As you compare Zero vs Catholic FastTrack for Lent and Fridays, picture keeping your vow with prayer intentions and autophagy timelines free on iOS and Android.',
    path: '/zero-alternative',
  },
  blog: {
    title: 'Catholic Fasting Blog | Catholic FastTrack',
    description:
      'Guides on Lent, Friday fasting, prayer intentions, and autophagy — clear tips for Catholics using Catholic FastTrack.',
    path: '/blog',
  },
  contact: {
    title: 'Contact Us | Catholic FastTrack',
    description:
      'Questions about Catholic FastTrack? Reach the team by email — feedback and prayer intentions welcome.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy Policy | Catholic FastTrack',
    description:
      'Read how Catholic FastTrack collects, uses, and protects personal information for the app and website.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | Catholic FastTrack',
    description: 'Terms governing use of the Catholic FastTrack website and app.',
    path: '/terms-and-conditions',
  },
  reportAudit: {
    title: 'SEO & Site Audit Report | Catholic FastTrack',
    description: 'Internal SEO and site audit report for Catholic Fasting / Catholic FastTrack.',
    path: '/report-audit',
    noindex: true,
  },
  notFound: {
    title: 'Page Not Found | Catholic FastTrack',
    description: 'The requested page could not be found on Catholic FastTrack.',
    path: '/404',
    noindex: true,
  },
} as const satisfies Record<string, PageMetaEntry>

export const blogPageMeta: Record<
  string,
  { title: string; description: string; path: string }
> = {
  'autophagy-during-lent': {
    title: 'What Autophagy Means During Lent',
    description:
      'How cellular renewal fits with Lenten fasting — and why seeing your healing window can deepen both body and prayer.',
    path: '/blog/autophagy-during-lent',
  },
  'friday-fasting-rhythm': {
    title: 'Building a Friday Fasting Rhythm',
    description:
      'Simple habits that help Catholics keep Friday abstinence and intermittent fasting without burnout.',
    path: '/blog/friday-fasting-rhythm',
  },
  'prayer-intention-while-fasting': {
    title: 'Prayer Intentions While You Fast',
    description:
      'Pair your fasting hours with a clear spiritual intention so the clock serves something greater than willpower alone.',
    path: '/blog/prayer-intention-while-fasting',
  },
  'reading-your-autophagy-timeline': {
    title: 'How to Read Your Autophagy Timeline',
    description:
      'A calm walkthrough of what the tracker shows — from early fasting to peak cellular cleanup estimates.',
    path: '/blog/reading-your-autophagy-timeline',
  },
  'water-rest-during-fast': {
    title: 'Water, Rest, and Gentle Movement During a Fast',
    description:
      'Practical ways to care for your body while you fast — so sacrifice stays sustainable and peace stays intact.',
    path: '/blog/water-rest-during-fast',
  },
  'offering-your-fast': {
    title: 'Offering Your Fast: From Timer to Sacrifice',
    description:
      'How to turn tracked fasting hours into a conscious gift — united with Christ and offered for love.',
    path: '/blog/offering-your-fast',
  },
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized === '/' ? '/' : normalized.replace(/\/$/, '') || '/'}`
}
