import logo from '../assets/logo.png'
import '../styles/footer.css'

const MAPS_URL = 'https://maps.app.goo.gl/z6BxUGCCekgpjPqW7?g_st=ic'
const CURRENT_YEAR = new Date().getFullYear()

export default function Footer({ onContactOpen }) {
  return (
    <footer className="footer-wrapper">
      <div className="container">

        {/* Top row: brand + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img
              src={logo}
              alt="Ram Agencies"
              className="footer-brand-logo"
              width="40"
              height="40"
              loading="lazy"
              decoding="async"
            />
            <span className="footer-brand-name">Ram Agencies</span>
          </div>
          <button
            onClick={onContactOpen}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              color: '#2b2d31',
              background: '#ffffff',
              borderRadius: '9999px',
              padding: '10px 28px',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-block',
              whiteSpace: 'nowrap',
            }}
          >
            Contact Us
          </button>
        </div>

        {/* Middle: office */}
        <div className="footer-middle">
          <div className="footer-office">
            <a href="mailto:info@ramagencies.in" className="footer-office-link">
              info@ramagencies.in
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-office-link footer-location"
            >
              <span className="footer-pin" aria-hidden>
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                  <path
                    d="M7 0C3.13 0 0 3.13 0 7c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 7 4.5a2.5 2.5 0 0 1 0 5z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              Hyderabad
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider" aria-hidden />

        {/* Copyright */}
        <div className="footer-colophon">
          <span>© {CURRENT_YEAR} Ram Agencies, Hyderabad</span>
        </div>

      </div>
    </footer>
  )
}
