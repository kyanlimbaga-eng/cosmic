import { useEffect, useRef } from 'react'

function clampProgress(value) {
  return Math.min(1, Math.max(0, value))
}

export function useScrollEffects() {
  const ref = useRef(null)

  useEffect(() => {
    const page = ref.current
    const progressLine = page.querySelector('.page-scroll-progress')
    const hero = page.querySelector('.hero')
    const steps = [...page.querySelectorAll('.experience-step')]
    const markers = steps.map((step) => step.querySelector('.experience-marker'))
    const scroller = document.scrollingElement ?? document.documentElement
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = null

    function update() {
      frame = null
      const { scrollTop, scrollHeight, clientHeight } = scroller
      const pageProgress = clampProgress(scrollTop / Math.max(1, scrollHeight - clientHeight))
      const heroProgress = clampProgress(scrollTop / Math.max(1, hero.offsetHeight))
      const viewportMiddle = clientHeight / 2
      const markerCenters = markers.map((marker) => {
        const bounds = marker.getBoundingClientRect()
        return bounds.top + bounds.height / 2
      })
      const currentStep = markerCenters.findLastIndex((center) => center <= viewportMiddle)

      progressLine.style.setProperty('--page-progress', pageProgress)
      hero.style.setProperty('--hero-grid-drift', `${heroProgress * 32}px`)
      steps.forEach((step, index) => {
        const center = markerCenters[index]
        const nextCenter = markerCenters[index + 1]
        if (nextCenter !== undefined) {
          const fill = clampProgress((viewportMiddle - center) / Math.max(1, nextCenter - center))
          step.style.setProperty('--timeline-fill', fill)
        }
        step.toggleAttribute('data-reached', index <= currentStep)
        step.toggleAttribute('data-current', index === currentStep)
      })
    }

    function scheduleUpdate() {
      if (motion.matches && frame === null) frame = window.requestAnimationFrame(update)
    }

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleUpdate) : null
    resizeObserver?.observe(page)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    motion.addEventListener('change', scheduleUpdate)
    scheduleUpdate()

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      motion.removeEventListener('change', scheduleUpdate)
      resizeObserver?.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
