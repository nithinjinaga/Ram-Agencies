import { useRef, useCallback } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/whoweserve.css'

const CLIENTS = [
  {
    title: 'Corporate Cafeterias',
    body: 'Everyday dining to restore energy, focus, and harmony through food that is familiar yet fresh.',
  },
  {
    title: 'Educational Institutes',
    body: 'Sought-after dining on university campuses with student-centric menus and fun, functional spaces.',
  },
  {
    title: 'Healthcare Institutions',
    body: 'Research-backed, comfort-driven meals that support healing and wellbeing.',
  },
  {
    title: 'Manufacturing Workforce',
    body: 'High-volume, nutritious meals served on shift schedules, built for consistency under pressure.',
  },
  {
    title: 'IT Parks & Tech Campuses',
    body: 'Diverse, rotating menus for discerning professionals who expect quality at every meal.',
  },
  {
    title: 'Banquet & Event Services',
    body: 'Exclusive catering and dining solutions for institutions hosting large-scale events.',
  },
]

// Detect touch devices once at module level — avoids repeated matchMedia calls
const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

export default function WhoWeServe() {
  const [headerRef, headerIn] = useInView({ threshold: 0.3 })

  return (
    <section className="wws-section" id="who-we-serve">
      <div className="container">
        <header
          ref={headerRef}
          className={`wws-header ${headerIn ? 'in-view' : ''}`}
        >
          <h2 className={`wws-title reveal ${headerIn ? 'in-view' : ''}`}>
            <span className="line"><span style={{ '--i': 0 }}>Who we</span></span>
            <span className="line"><span style={{ '--i': 1 }}><em>serve.</em></span></span>
          </h2>
        </header>

        <div className="wws-grid">
          {CLIENTS.map((item, i) => (
            <Card key={item.title} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ title, body, index }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const cardRef = useRef(null)
  const ticking = useRef(false)
  const cachedRect = useRef(null)

  // Cache the bounding rect once on mouse enter to avoid reading it on every move
  const onEnter = useCallback(() => {
    cachedRect.current = cardRef.current?.getBoundingClientRect() ?? null
  }, [])

  const onMove = useCallback((e) => {
    if (ticking.current || !cachedRect.current) return
    ticking.current = true
    requestAnimationFrame(() => {
      const rect = cachedRect.current
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const card = cardRef.current
      if (card) {
        card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`
        card.style.boxShadow = `${-x * 12}px ${-y * 12}px 32px rgba(0,0,0,0.10)`
      }
      ticking.current = false
    })
  }, [])

  const onLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = ''
    card.style.boxShadow = ''
    cachedRect.current = null
  }, [])

  return (
    <article
      ref={(el) => { ref.current = el; cardRef.current = el }}
      className={`wws-card fade-up ${inView ? 'in-view' : ''}`}
      style={{ '--delay': `${index * 80}ms` }}
      onMouseEnter={isTouch ? undefined : onEnter}
      onMouseMove={isTouch ? undefined : onMove}
      onMouseLeave={isTouch ? undefined : onLeave}
    >
      <h3 className="wws-card-title">{title}</h3>
      <p className="wws-card-body">{body}</p>
    </article>
  )
}
