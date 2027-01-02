import { faqs } from './faqs'
import { blogPosts } from './blogPosts'
import {
  APP_STORE_URL,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
} from './site'
import { absoluteUrl } from './pageMeta'

export type JsonLd = Record<string, unknown>

function orgSchema(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'CatholicFastTrack',
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [FACEBOOK_URL],
  }
}

function softwareAppSchema(): JsonLd {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE_NAME,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    description:
      'Catholic fasting tracker focused on autophagy — Lent, Fridays, intentional fasts, and educational cellular healing timelines.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    downloadUrl: [PLAY_STORE_URL, APP_STORE_URL],
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

function webSiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function faqPageSchema(): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

function breadcrumb(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function wrap(...graph: JsonLd[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function homeSchema(): JsonLd {
  return wrap(orgSchema(), softwareAppSchema(), webSiteSchema(), faqPageSchema())
}

export function blogIndexSchema(): JsonLd {
  return wrap(
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'Catholic Fasting Blog',
      description:
        'Guides on Lent, Friday fasting, prayer intentions, and autophagy for Catholics.',
      url: absoluteUrl('/blog'),
      publisher: { '@id': `${SITE_URL}/#organization` },
      blogPost: blogPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        image: absoluteUrl(post.image),
        description: post.excerpt,
      })),
    },
    {
      '@type': 'ItemList',
      itemListElement: blogPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  )
}

function toIsoDate(displayDate: string): string {
  const parsed = Date.parse(displayDate)
  if (Number.isNaN(parsed)) return new Date().toISOString().slice(0, 10)
  return new Date(parsed).toISOString().slice(0, 10)
}

export function blogPostSchema(post: {
  slug: string
  title: string
  excerpt: string
  date: string
  modifiedDate?: string
  image: string
}): JsonLd {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return wrap(
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      image: absoluteUrl(post.image),
      datePublished: toIsoDate(post.date),
      dateModified: toIsoDate(post.modifiedDate ?? post.date),
      mainEntityOfPage: url,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  )
}

export function contactSchema(): JsonLd {
  return wrap(
    {
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#webpage`,
      name: 'Contact Us',
      url: absoluteUrl('/contact'),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
    orgSchema(),
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  )
}

export function webPageSchema(opts: {
  path: string
  name: string
  description: string
}): JsonLd {
  return wrap(
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl(opts.path)}#webpage`,
      name: opts.name,
      description: opts.description,
      url: absoluteUrl(opts.path),
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: opts.name, path: opts.path },
    ]),
  )
}

export function autophagyCalculatorSchema(): JsonLd {
  const url = absoluteUrl('/autophagy-calculator')
  return wrap(
    {
      '@type': 'WebApplication',
      '@id': `${url}#calculator`,
      name: 'Catholic Autophagy Fasting Calculator',
      url,
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Educational Catholic fasting and autophagy stage calculator estimating ketosis and cellular renewal windows paired with prayer intentions.',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are the autophagy calculator estimates medical advice?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. The stages and timelines shown by the calculator are general educational estimates based on typical fasting physiology, not personalized medical advice. Always talk to your doctor before starting or changing a fasting routine.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much do the calculator and Catholic FastTrack cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The autophagy calculator on catholicfasting.com is free with no signup, and Catholic FastTrack is free to download on iOS and Android.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is Catholic FastTrack different from a regular fasting timer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Catholic FastTrack pairs your personalized autophagy timeline and schedule generator (12:12 to 20:4) with Catholic prayer intentions, hydration goals, and Lent and Friday rhythm.',
          },
        },
      ],
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Autophagy Calculator', path: '/autophagy-calculator' },
    ]),
  )
}

export function catholicFastingRulesSchema(): JsonLd {
  const url = absoluteUrl('/catholic-fasting-rules')
  return wrap(
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: 'Catholic Fasting Rules for Lent & Fridays (Plus How Autophagy Fits)',
      description:
        'Plain-English guide to Catholic Ash Wednesday, Good Friday, and Lenten Friday fasting and abstinence norms, exemptions, and how autophagy timelines fit alongside prayer.',
      mainEntityOfPage: url,
      image: `${SITE_URL}/images/hero-phones.png`,
      datePublished: '2026-12-30',
      dateModified: '2026-12-30',
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
      },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Catholic Fasting Rules', path: '/catholic-fasting-rules' },
    ]),
  )
}

export function zeroAlternativeSchema(): JsonLd {
  const url = absoluteUrl('/zero-alternative')
  return wrap(
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: 'Catholic Alternative to the Zero Fasting App',
      description:
        'Fair comparison of Zero vs Catholic FastTrack, Decrease, and Catholic Fasting as of December 31, 2026 — uniting Catholic prayer intentions with personalized autophagy timelines.',
      mainEntityOfPage: url,
      image: `${SITE_URL}/images/hero-phones.png`,
      datePublished: '2026-12-31',
      dateModified: '2026-12-31',
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does the cost compare between Zero and Catholic FastTrack?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "As of December 31, 2026, Zero's free tier tracks one rolling week of data, while Zero Plus costs $9.99/month or $89.99/year USD (with a 7-day free trial or $4.99 first-month intro for new subscribers). Catholic FastTrack is free to download on iOS and Android (with optional in-app purchases/subscriptions managed via Apple or Google), and its web Autophagy Calculator at /autophagy-calculator is free with zero signup. Decrease is also free to download and try.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can I switch from Zero to Catholic FastTrack for Lent and Friday abstinence?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Because Zero lacks Catholic prayer intentions and the Lent, Ash Wednesday, Good Friday, and Friday abstinence rhythm, Catholic FastTrack lets you attach a Spiritual Intention to Lent, Friday, or custom 12:12-20:4 fasts and optionally sync with your device calendar.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Catholic FastTrack medical advice or official Church teaching?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Catholic FastTrack provides educational estimates only, not medical advice. Talk to a doctor before fasting, especially if you are pregnant, nursing, a minor, or managing a chronic illness. It is a personal companion and does not replace Church teaching or pastoral guidance.',
          },
        },
      ],
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Zero Fasting App Alternative', path: '/zero-alternative' },
    ]),
  )
}
