import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import ScrollReveal from './ScrollReveal'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Maria S.',
    role: 'Lenten faster',
    quote:
      'I finally understand when my body enters autophagy. No more guessing — I feel in control of my health and my Lenten offering.',
  },
  {
    name: 'James L.',
    role: 'Friday faster',
    quote:
      'Knowing my autophagy window kept me motivated through every fast. Faith and clarity in one calm app.',
  },
  {
    name: 'Catherine R.',
    role: 'Busy parent',
    quote:
      'I tried other fasting apps, but none showed me the science with spiritual intention. Catholic FastTrack explains what my body is doing.',
  },
  {
    name: 'Thomas K.',
    role: 'Intermittent faster',
    quote:
      'The calculator told me exactly when healing peaks for my body. My energy — and my prayer life — have never been steadier.',
  },
  {
    name: 'Anne M.',
    role: 'New Catholic',
    quote:
      'The timeline made fasting feel less intimidating. I can see progress hour by hour and offer it up with intention.',
  },
]

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 })
  const [dragging, setDragging] = useState(false)

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current
    if (!track) return

    dragRef.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: track.scrollLeft,
    }
    setDragging(true)
    track.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current
    if (!track || !dragRef.current.active) return

    const delta = event.clientX - dragRef.current.startX
    track.scrollLeft = dragRef.current.scrollLeft - delta
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const track = trackRef.current
    if (!track || !dragRef.current.active) return

    dragRef.current.active = false
    setDragging(false)
    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId)
    }
  }

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector<HTMLElement>('.testimonial-card')
    const amount = card ? card.offsetWidth + 20 : 320
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section id="testimonials" className="testimonials section-dark">
      <div className="container">
        <ScrollReveal className="testimonials-intro">
          <span className="section-label">Testimonials</span>
          <h2 className="testimonials-title">Why They Believe In Us</h2>
          <p className="testimonials-desc">
            Catholics use Catholic FastTrack because it shows when healing actually
            starts — not just when a timer runs out.
          </p>
        </ScrollReveal>

        <ScrollReveal className="testimonials-carousel" delay={100}>
          <div className="testimonials-controls">
            <button
              type="button"
              className="testimonials-nav"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous testimonials"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="testimonials-nav"
              onClick={() => scrollByCard(1)}
              aria-label="Next testimonials"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <div
            ref={trackRef}
            className={`testimonials-track${dragging ? ' is-dragging' : ''}`}
            tabIndex={0}
            role="region"
            aria-label="Testimonials"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <div className="testimonial-stars" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
          <p className="testimonials-hint">Drag or scroll to browse reviews</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
