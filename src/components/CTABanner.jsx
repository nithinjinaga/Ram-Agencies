import { useRef, useCallback } from 'react'
import { useInView } from '../hooks/useInView'
import '../styles/cta.css'

export default function CTABanner() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const btnRef = useRef(null)

  // Subtle magnetic pull on the CTA — within ~14px
  const onMove = useCallback((e) => {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    btn.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`
  }, [])
  const onLeave = useCallback(() => {
    const btn = btnRef.current
    if (btn) btn.style.transform = ''
  }, [])

  return (
    <section
      ref={ref}
      className={`invite-section ${inView ? 'in-view' : ''}`}
      id="contact"
    >
      <div className="container">
        <div className="invite-grid">
          <aside className="invite-meta">
            <span className="invite-coord">Hyderabad · On request</span>
          </aside>

          <div className="invite-body">
            <h2 className="invite-title reveal in-view">
              <span className="line"><span style={{ '--i': 0 }}>Visit the</span></span>
              <span className="line"><span style={{ '--i': 1 }}><em>kitchen.</em></span></span>
            </h2>

            <p className="invite-prose">
              An hour on the floor explains what a brochure cannot. We host walkthroughs
              for operators, food committees, and procurement teams, by appointment and
              without obligation.
            </p>

            <div className="invite-actions" onMouseMove={onMove} onMouseLeave={onLeave}>
              <a
                ref={btnRef}
                href="mailto:info@ramagencies.in"
                className="invite-primary"
              >
                <span>Contact</span>
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden>
                  <path d="M0 6h18M14 1l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square" />
                </svg>
              </a>
            </div>

            <dl className="invite-correspondence">
              <div>
                <dt>Correspondence</dt>
                <dd>info@ramagencies.in</dd>
              </div>
              <div>
                <dt>Office hours</dt>
                <dd>Mon to Sat · 09:30 to 19:00 IST</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
