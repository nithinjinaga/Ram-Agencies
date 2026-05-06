import { useRef, useState, useCallback } from 'react'
import { useParallax } from '../hooks/useParallax'

const VIDEO_SRC = '/hero-video.mp4'

export default function Hero() {
  const videoRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const bgRef = useParallax(0.35)

  const handleMouseEnter = useCallback(() => {
    setHovering(true)
    const video = videoRef.current
    if (video) {
      video.currentTime = 0
      video.play().catch(() => {})
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHovering(false)
    const video = videoRef.current
    if (video) video.pause()
  }, [])

  return (
    <section
      style={styles.section}
      id="hero"
      className="hero-section"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Parallax background image — served from /public for LCP preload to match */}
      <div
        ref={bgRef}
        style={{
          ...styles.mediaBg,
          backgroundImage: `url('/hero-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          opacity: hovering ? 0 : 1,
          willChange: 'transform',
        }}
        aria-hidden
      />

      {/* Video layer */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        style={{
          ...styles.mediaBg,
          objectFit: 'cover',
          opacity: hovering ? 1 : 0,
        }}
        muted
        playsInline
        preload="none"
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
