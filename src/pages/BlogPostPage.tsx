import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import {
  getBlogPost,
  getRelatedPosts,
  type BlogBlock,
  type TextRun,
} from '../data/blogPosts'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import { blogPostSchema } from '../data/schema'
import './LegalPage.css'
import './BlogPage.css'
import './BlogPostPage.css'

function renderRuns(runs: TextRun[]) {
  return runs.map((run, idx) => {
    if (typeof run === 'string') return run
    if ('ec' in run) {
      return (
        <em key={idx} className="ec">
          {run.ec}
        </em>
      )
    }
    if ('strong' in run) {
      return <strong key={idx}>{run.strong}</strong>
    }
    return (
      <Link key={idx} to={run.link.to}>
        {run.link.label}
      </Link>
    )
  })
}

function renderBlock(block: BlogBlock, idx: number) {
  if (block.type === 'bang') {
    return (
      <p key={idx} className="blog-bang">
        {block.text}
      </p>
    )
  }
  if (block.type === 'ul') {
    return (
      <ul key={idx} className="blog-list">
        {block.items.map((item, itemIdx) => (
          <li key={itemIdx}>{renderRuns(item)}</li>
        ))}
      </ul>
    )
  }
  return <p key={idx}>{renderRuns(block.runs)}</p>
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPost(slug) : undefined
  const meta = slug ? blogPageMeta[slug] : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post || !meta) {
    return (
      <>
        <PageMeta
          title={`Post not found | ${pageMeta.blog.title}`}
          description={pageMeta.blog.description}
          path="/blog"
          noindex
        />
        <Header />
        <main className="legal-page">
          <section className="legal-hero">
            <div className="container">
              <h1>Post not found</h1>
              <p className="legal-updated">
                That blog post doesn&apos;t exist or may have been moved.
              </p>
            </div>
          </section>
          <section className="container">
            <p className="legal-back blog-back">
              <Link to="/autophagy-calculator">Estimate your autophagy window</Link> ·{' '}
              <Link to="/catholic-fasting-rules">Catholic Fasting Rules</Link> ·{' '}
              <Link to="/blog">← Back to blog</Link>
            </p>
          </section>
        </main>
        <Footer />
      </>
    )
  }

  const related = getRelatedPosts(post.slug)

  return (
    <>
      <PageMeta
        title={meta.title}
        description={meta.description}
        path={meta.path}
        image={post.image}
        jsonLd={blogPostSchema(post)}
      />
      <Header />
      <main>
        <article className="legal-page blog-post-page">
        <section className="blog-post-hero">
          <div className="container blog-post-hero-inner">
            <Link to="/blog" className="blog-post-kicker">
              ← Blog
            </Link>
            <span className="blog-post-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="blog-post-date">
              Published <time dateTime={post.date}>{post.date}</time> · Updated{' '}
              <time dateTime={post.modifiedDate}>{post.modifiedDate}</time>
            </p>
          </div>
        </section>

        <section className="container">
          <div className="blog-post-layout">
            <img
              src={post.image}
              alt={post.imageAlt}
              className="blog-post-cover"
            />

            <p className="blog-snippet">{post.leadAnswer}</p>

            <div className="blog-post-body">
              {post.sections.map((section, sIdx) => (
                <div key={sIdx}>
                  {section.heading && <h2>{section.heading}</h2>}
                  {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
                </div>
              ))}
            </div>

            <div className="blog-disclaimer" role="note" aria-label="Medical and Church disclaimer">
              <strong>Educational &amp; Spiritual Disclaimer:</strong> Autophagy timelines and
              fasting guides are educational estimates only, not medical advice. Talk to your
              doctor before fasting, especially if you are pregnant, nursing, a minor, or
              managing any health condition or medication. Catholic FastTrack is a personal
              companion and does not replace Catholic Church teaching, diocesan norms, or
              pastoral guidance.
            </div>

            <div className="blog-cta-box">
              <h2>Fast With Prayer and Clarity</h2>
              <p>
                Download Catholic FastTrack free on iOS and Android, or preview your window
                first in the web Autophagy Calculator — no account needed.
              </p>
              <StoreBadges />
              <div className="blog-cta-links">
                <Link to="/autophagy-calculator">Try the Free Autophagy Calculator</Link>
                <Link to="/catholic-fasting-rules">Catholic Fasting Rules for Lent &amp; Fridays</Link>
                <Link to="/zero-alternative">Catholic Alternative to Zero</Link>
              </div>
            </div>

            {related.length > 0 && (
              <aside className="blog-related">
                <h2>More from the blog</h2>
                <div className="blog-related-grid">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className="blog-related-card"
                    >
                      <img src={item.image} alt="" />
                      <div>
                        <span>{item.category}</span>
                        <strong>{item.title}</strong>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            )}

            <p className="legal-back blog-back">
              <Link to="/autophagy-calculator">Estimate your autophagy window</Link> ·{' '}
              <Link to="/catholic-fasting-rules">Catholic Fasting Rules</Link> ·{' '}
              <Link to="/zero-alternative">Zero App Alternative</Link> ·{' '}
              <Link to="/blog">← Back to blog</Link>
            </p>
          </div>
        </section>
      </article>
      </main>
      <Footer />
    </>
  )
}
