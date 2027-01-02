import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { blogPosts } from '../data/blogPosts'
import { pageMeta } from '../data/pageMeta'
import { blogIndexSchema } from '../data/schema'
import './LegalPage.css'
import './BlogPage.css'

export default function BlogPage() {
  return (
    <>
      <PageMeta
        title={pageMeta.blog.title}
        description={pageMeta.blog.description}
        path={pageMeta.blog.path}
        jsonLd={blogIndexSchema()}
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Blog</h1>
            <p className="legal-updated">
              Faith, fasting, and autophagy — notes for Catholics walking the path.
            </p>
          </div>
        </section>

        <section className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="blog-card"
              >
                <img
                  src={post.image}
                  alt=""
                  className="blog-card-image"
                />
                <div className="blog-card-body">
                  <span className="blog-card-category">{post.category}</span>
                  <h2 className="blog-card-title">{post.title}</h2>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-meta">
                    <time>{post.date}</time>
                    <span className="blog-card-read">Read more →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <p className="legal-back blog-back">
            <Link to="/autophagy-calculator">Try the Autophagy Calculator</Link> ·{' '}
            <Link to="/catholic-fasting-rules">Catholic Fasting Rules</Link> ·{' '}
            <Link to="/zero-alternative">Zero App Alternative</Link> ·{' '}
            <Link to="/">← Back to home</Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
