import { useEffect, useRef } from 'react'

function clampProgress(value) {
  return Math.min(1, Math.max(0, value))
}

export function useScrollEffects(sceneRef) {
  const ref = useRef(null)

  useEffect(() => {
    const page = ref.current
    const hero = page.querySelector('#top')
    const portal = page.querySelector('.contact-portal')
    const scene = sceneRef.current
    const timelines = [...page.querySelectorAll('.cosmic-timeline')].map((timeline) =>
      [...timeline.querySelectorAll('[data-timeline-step]')].map((step) => ({
        step,
        marker: step.querySelector('[data-timeline-marker]'),
      })),
    )
    const scroller = document.scrollingElement ?? document.documentElement
    let frame = null
    let trailLength = 0

    function update() {
      frame = null
      const { scrollTop, scrollHeight, clientHeight } = scroller
      const pageProgress = clampProgress(scrollTop / Math.max(1, scrollHeight - clientHeight))
      const heroBounds = hero.getBoundingClientRect()
      const portalBounds = portal?.getBoundingClientRect()
      const viewportMiddle = clientHeight * 0.5
      const centersByTimeline = timelines.map((timeline) => timeline.map(({ marker }) => {
        const bounds = marker.getBoundingClientRect()
        return bounds.top + bounds.height / 2
      }))

      scene.scrollTop = scrollTop
      if (scene.heroHeight !== heroBounds.height) {
        scene.heroHeight = heroBounds.height
        page.style.setProperty('--cosmic-hero-height', `${scene.heroHeight}px`)
      }
      page.style.setProperty('--page-progress', pageProgress)
      page.style.setProperty('--cosmic-scroll-far', `${-Math.min(scrollTop * 0.012, clientHeight * 0.08)}px`)
      page.style.setProperty('--cosmic-scroll-near', `${-Math.min(scrollTop * 0.026, clientHeight * 0.16)}px`)

      const rings = 1 - clampProgress(scrollTop / Math.min(390, Math.max(1, heroBounds.height * 0.55)))
      hero.style.setProperty('--space-rings-opacity', rings)
      hero.toggleAttribute('data-rings-faded', rings === 0)
      hero.toggleAttribute('data-space-paused', heroBounds.bottom <= 0)

      if (portalBounds) {
        const centerY = portalBounds.top + portalBounds.height / 2
        const distance = Math.abs(centerY - viewportMiddle)
        const strength = clampProgress(1 - distance / (clientHeight * 0.65))
        scene.portal = strength > 0 ? {
          x: portalBounds.left + portalBounds.width / 2,
          y: centerY,
          radius: portalBounds.width * 0.62,
          strength,
        } : null

        const nextLength = Math.max(1, Math.round(scrollTop + centerY - scene.heroHeight))
        if (trailLength !== nextLength) {
          trailLength = nextLength
          page.style.setProperty('--cosmic-trail-length', `${trailLength}px`)
        }
        page.style.setProperty('--cosmic-journey', clampProgress((scrollTop + viewportMiddle - scene.heroHeight) / trailLength))
      }

      timelines.forEach((timeline, group) => {
        const centers = centersByTimeline[group]
        const current = centers.findLastIndex((center) => center <= viewportMiddle)
        timeline.forEach(({ step }, index) => {
          const next = centers[index + 1]
          if (next !== undefined) {
            const fill = clampProgress((viewportMiddle - centers[index]) / Math.max(1, next - centers[index]))
            step.style.setProperty('--timeline-fill', fill)
          }
          step.toggleAttribute('data-reached', index <= current)
          step.toggleAttribute('data-current', index === current)
        })
      })
    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleUpdate) : null
    resizeObserver?.observe(page)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver?.disconnect()
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [sceneRef])

  return ref
}
