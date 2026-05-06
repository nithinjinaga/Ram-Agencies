import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import '../styles/contact-modal.css'

const EMAIL = 'info@ramagencies.in'
const MAPS_URL = 'https://maps.app.goo.gl/z6BxUGCCekgpjPqW7?g_st=ic'

export default function ContactModal({ open, onClose }) {
  const onKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onKeyDown])

  if (!open) return null

  return createPortal(
    <div
      className="cm-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Ram Agencies"
    >
      <div className="cm-card" onClick={(e) => e.stopPropagation()}>

        {/* Close button */}
        <button className="cm-close" onClick={onClose} aria-label="Close contact popup">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        {/* Eyebrow */}
        <div className="cm-eyebrow">
          <span className="cm-dot" />
          Ram Agencies
        </div>

        {/* Heading */}
        <h2 className="cm-heading">Let's talk.</h2>

        <p className="cm-sub">
          Reach us directly — we respond within one business day.
        </p>

        {/* Email block */}
        <a href={`mailto:${EMAIL}`} className="cm-email">
          <svg className="cm-email-icon" width="18" height="14" viewBox="0 0 18 14" fill="none">
            <rect x="1" y="1" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M1 4l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {EMAIL}
        </a>

        <div className="cm-divider" />

        {/* Location */}
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cm-location"
        >
          <svg className="cm-location-pin" width="12" height="16" viewBox="0 0 12 16" fill="none">
            <path
              d="M6 0C2.69 0 0 2.69 0 6c0 4.5 6 10 6 10s6-5.5 6-10c0-3.31-2.69-6-6-6zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"
              fill="currentColor"
            />
          </svg>
          Hyderabad, India
        </a>

        {/* Primary CTA */}
        <a href={`mailto:${EMAIL}`} className="cm-cta">
          Send us a message
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

      </div>
    </div>,
    document.body
  )
}
