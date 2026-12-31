import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { getBlogPost, getRelatedPosts } from '../data/blogPosts'
import { blogPageMeta, pageMeta } from '../data/pageMeta'
import { blogPostSchema } from '../data/schema'
import './LegalPage.css'
import './BlogPage.css'
import './BlogPostPage.css'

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
        <div className="legal-page">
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
        </div>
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
      <article className="legal-page blog-post-page">
        <section className="blog-post-hero">
          <div className="container blog-post-hero-inner">
            <Link to="/blog" className="blog-post-kicker">
              ← Blog
            </Link>
            <span className="blog-post-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="blog-post-date">
              <time dateTime={post.date}>{post.date}</time>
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

            <div className="blog-post-body">
              {post.content.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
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
              <Link to="/blog">← Back to blog</Link>
            </p>
          </div>
        </section>
      </article>
      <Footer />
    </>
  )
}
