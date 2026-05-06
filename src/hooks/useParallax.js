import { useEffect, useRef } from 'react'

export function useParallax(speed = 0.4) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // No perceptible benefit on touch devices — skip to save CPU/battery
    if (window.matchMedia('(max-width: 768px)').matches) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        el.style.transform = `translateY(${window.scrollY * speed}px)`
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return ref
}
