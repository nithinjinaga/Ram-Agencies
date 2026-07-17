import { useRef, useState, useEffect } from 'react'
import { useParallax } from '../hooks/useParallax'

const VIDEO_SRC = '/hero-video.mp4'

// Evaluated once — avoids repeated matchMedia calls on every render
const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

export default function Hero() {
  const videoRef = useRef(null)
  const [videoActive, setVideoActive] = useState(false)
  const bgRef = useParallax(0.35)

  // Autoplay on load. The `autoPlay` attribute handles most browsers;
  // this is a belt-and-suspenders retry for any that ignore it initially.
  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <section
      style={styles.section}
      id="hero"
      className="hero-section"
    >
      {/* Parallax background image */}
      <div
        ref={bgRef}
        style={{
          ...styles.mediaBg,
          // On mobile: no parallax offset so video/image fills viewport correctly
          ...(isTouch ? styles.mediaBgMobile : {}),
          backgroundImage: `url('/hero-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          opacity: videoActive ? 0 : 1,
          willChange: isTouch ? 'auto' : 'transform',
        }}
        aria-hidden
      />

      {/* Video layer */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster="/hero-bg.jpg"
        onPlaying={() => setVideoActive(true)}
        onPause={() => setVideoActive(false)}
        style={{
          ...styles.mediaBg,
          // On mobile: full height, no offset — ensures full coverage in portrait
          ...(isTouch ? styles.mediaBgMobile : {}),
          objectFit: 'cover',
          opacity: videoActive ? 1 : 0,
        }}
        autoPlay
        muted
        playsInline
        preload="auto"
        loop
        aria-hidden
      />

      {/* Dark gradient overlay */}
      <div style={styles.overlay} aria-hidden />

      {/* Content */}
      <div className="container" style={styles.inner}>
        <h1 style={styles.headline} className="hero-headline">
          10,000 Meals<br />
          One Kitchen<br />
          Zero Compromise.
        </h1>
      </div>
    </section>
  )
}

const styles = {
  section: {
    position: 'relative',
    height: '100vh',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    cursor: 'default',
  },
  // Desktop: extra height + negative top offset for parallax scroll room
  mediaBg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '120%',
    top: '-10%',
    pointerEvents: 'none',
    zIndex: 0,
    transition: 'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
  // Mobile: exact viewport fill — no parallax offset needed
  mediaBgMobile: {
    height: '100%',
    top: '0',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1,
    background:
      'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.75) 100%)',
  },
  inner: {
    position: 'relative',
    zIndex: 3,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  headline: {
    fontSize: 'clamp(40px, 6vw, 72px)',
    fontWeight: 800,
    lineHeight: 1.12,
    letterSpacing: '-0.02em',
    color: '#FFFFFF',
    maxWidth: '800px',
    textShadow: '0 2px 40px rgba(0,0,0,0.5)',
  },
}
