import { useRef, useState, useCallback, useEffect } from 'react'
import { useParallax } from '../hooks/useParallax'

const VIDEO_SRC = '/hero-video.mp4'

// Evaluated once — avoids repeated matchMedia calls on every render
const isTouch = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

export default function Hero() {
  const videoRef = useRef(null)
  const [videoActive, setVideoActive] = useState(false)
  const bgRef = useParallax(0.35)

  // Desktop: hover triggers video
  const handleMouseEnter = useCallback(() => {
    if (isTouch) return
    setVideoActive(true)
    const video = videoRef.current
    if (video) {
      video.currentTime = 0
      video.play().catch(() => {})
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    if (isTouch) return
    setVideoActive(false)
    const video = videoRef.current
    if (video) video.pause()
  }, [])

  // Mobile: auto-play 1 second after page load
  useEffect(() => {
    if (!isTouch) return
    const timer = setTimeout(() => {
      const video = videoRef.current
      if (video) {
        video.play().catch(() => {})
        setVideoActive(true)
      }
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      style={styles.section}
      id="hero"
      className="hero-section"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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
        style={{
          ...styles.mediaBg,
          // On mobile: full height, no offset — ensures full coverage in portrait
          ...(isTouch ? styles.mediaBgMobile : {}),
          objectFit: 'cover',
          opacity: videoActive ? 1 : 0,
        }}
        muted
        playsInline
        preload="metadata"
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
