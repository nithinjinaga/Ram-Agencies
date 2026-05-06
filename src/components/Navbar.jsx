import { useState, useEffect } from 'react'
import logo from '../assets/logo.png'
import '../styles/navbar.css'

const NAV_LINKS = [
  { label: 'Services', href: '#who-we-serve' },
  { label: 'About', href: '#services' },
  { label: 'Facilities', href: '#facilities' },
]

export default function Navbar({ onContactOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header style={styles.header(scrolled)}>
      <nav style={styles.nav} className="container">
        <a href="#" style={styles.logo} aria-label="Ram Agencies home">
          <img
            src={logo}
            alt="Ram Agencies"
            style={styles.logoImg}
            className="navbar-logo-img"
            width="40"
            height="40"
            fetchpriority="high"
          />
          <span style={styles.logoText} className="navbar-logo-text">Ram Agencies</span>
        </a>

        <ul style={styles.navLinks} role="list" className="nav-links-desktop">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="nav-link">{label}</a>
            </li>
          ))}
          <li>
            <button className="nav-contact-btn" onClick={onContactOpen}>
              Contact Us
            </button>
          </li>
        </ul>

        <button
          style={styles.hamburger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="hamburger-btn"
        >
          <span style={styles.bar(menuOpen, 0)} />
          <span style={styles.bar(menuOpen, 1)} />
          <span style={styles.bar(menuOpen, 2)} />
        </button>
      </nav>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <button
            className="mobile-nav-link"
            style={{ textAlign: 'center', background: '#ffffff', color: '#E55B4D', fontWeight: 700, border: 'none', cursor: 'pointer', width: '100%', marginTop: '8px' }}
            onClick={() => { setMenuOpen(false); onContactOpen() }}
          >
            Connect Us
          </button>
        </div>
      )}
    </header>
  )
}

const styles = {
  header: (scrolled) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: scrolled
      ? 'rgba(0,0,0,0.70)'
      : 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.0) 100%)',
    backdropFilter: scrolled ? 'blur(16px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
    transition: 'background 300ms ease, backdrop-filter 300ms ease',
  }),
  nav: {
    display: 'flex',
    alignItems: 'center',
    height: '64px',
    gap: '32px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    flexShrink: 0,
  },
  logoImg: {
    height: '40px',
    width: 'auto',
    objectFit: 'contain',
    transform: 'translateY(-2px)',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: '30px',
    fontWeight: 280,
    fontVariationSettings: '"opsz" 60',
    color: '#FFFFFF',
    letterSpacing: '-0.03em',
    lineHeight: 1,
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '8px',
    marginLeft: 'auto',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    gap: '5px',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    marginLeft: 'auto',
  },
  bar: (open, idx) => ({
    display: 'block',
    width: '22px',
    height: '2px',
    background: '#FFFFFF',
    borderRadius: '2px',
    transition: 'transform 250ms ease, opacity 250ms ease',
    transform: open
      ? idx === 0 ? 'translateY(7px) rotate(45deg)'
        : idx === 2 ? 'translateY(-7px) rotate(-45deg)'
          : 'scaleX(0)'
      : 'none',
    opacity: open && idx === 1 ? 0 : 1,
  }),
  mobileMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '16px 24px 24px',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    background: 'rgba(0,0,0,0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
  },
}
