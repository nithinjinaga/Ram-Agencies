import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import cateringImg from '../assets/catering.jpg'
import '../styles/stats.css'

const FIGURES = [
  {
    value: 10000,
    suffix: '+',
    label: 'Meals on the line, daily',
    note: 'A consistent volume, prepared, plated, and dispatched from a single floor.',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Years of practice',
    note: 'Habit, not headline. A kitchen built one shift at a time.',
  },
  {
    value: 50,
    suffix: '+',
    label: 'Institutions in service',
    note: 'Long-running engagements with the country\'s most exacting clients.',
  },
  {
    value: 99,
    suffix: '%',
    label: 'Service uptime',
    note: 'Measured across years. The number reads small because failure does too.',
  },
]

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function Figure({ value, suffix, label, note, animate, index }) {
  const count = useCountUp(value, 2000, animate)
  return (
    <article
      className={`figure ${animate ? 'in-view' : ''}`}
      style={{ '--delay': `${index * 90}ms` }}
    >
      <div className="figure-numeral">
        <span className="figure-value">
          {animate ? count.toLocaleString() : value.toLocaleString()}
        </span>
        <span className="figure-suffix">{suffix}</span>
      </div>

      <div className="figure-meta">
        <h3 className="figure-label">{label}</h3>
        <p className="figure-note">{note}</p>
      </div>
    </article>
  )
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.25 })

  return (
    <section className="stats-section" id="about" ref={ref}>
      <div className="container">
        <header className={`stats-header ${inView ? 'in-view' : ''}`}>
          <div className="stats-title-row">
            <h2 className={`stats-title reveal ${inView ? 'in-view' : ''}`}>
              <span className="line"><span style={{ '--i': 0 }}>Our Impact</span></span>
              <span className="line"><span style={{ '--i': 1 }}>and <em>scale.</em></span></span>
            </h2>
            <img
              src={cateringImg}
              alt="Catering"
              className="stats-catering-img"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>

          <p className="stats-deck">
            Numbers worth quoting are the ones earned without ceremony: the same shift,
            the same standard, day after day.
          </p>
        </header>

        <div className="stats-rule" aria-hidden />

        <div className="stats-grid">
          {FIGURES.map((f, i) => (
            <Figure key={f.label} {...f} animate={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
