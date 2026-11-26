import { useEffect, useRef, useState } from 'react'

export function useInView({ threshold = 0.15, once = true, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [hasBeenInView, setHasBeenInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    function enter() {
      setInView(true)
      setHasBeenInView(true)
    }

    if (typeof IntersectionObserver === 'undefined') {
      enter()
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          enter()
          if (once) observer.unobserve(entry.target)
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once, rootMargin])

  return { ref, inView, hasBeenInView }
}
