import { useEffect } from 'react'

const starColors = ['#eee6ff', '#d1baff', '#aa8bf6', '#b8efff']
const frameInterval = 1000 / 30
const pointerCards = '[data-glow-effect="nebula"], [data-glow-effect="hologram"], [data-glow-effect="contact"]'

function clampUnit(value) {
  return Math.min(1, Math.max(0, value))
}

function createStars() {
  let seed = 16097
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }

  return Array.from({ length: 360 }, (_, index) => ({
    x: random(),
    y: random(),
    size: 0.45 + random() ** 2 * 1.35,
    brightness: 0.14 + random() * 0.48,
    depth: 0.2 + random() * 0.8,
    phase: random() * Math.PI * 2,
    speed: 0.55 + random() * 0.65,
    color: starColors[index % starColors.length],
    twinkles: index % 5 === 0,
    bright: index % 31 === 0,
  }))
}

export function useSpaceScene(pageRef, canvasRef, sceneRef) {
  useEffect(() => {
    const page = pageRef.current
    const hero = page.querySelector('#top')
    const sky = page.querySelector('.cosmic-sky')
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const scene = sceneRef.current
    const stars = createStars()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let motionEnabled = !motion.matches

    let width = 0
    let height = 0
    let starCount = stars.length
    let frame = null
    let lastTime = null
    let lastPaint = 0
    let elapsed = 0
    let scrollOffset = scene.scrollTop
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let trackedCard = null
    let pendingPointer = null

    function drawStar(star, px, py, color, opacity) {
      context.fillStyle = color
      if (star.bright) {
        context.globalAlpha = opacity * 0.3
        context.fillRect(px - 2, py - 0.35, 4, 0.7)
        context.fillRect(px - 0.35, py - 2, 0.7, 4)
      }
      context.globalAlpha = opacity
      context.fillRect(px - star.size / 2, py - star.size / 2, star.size, star.size)
    }

    function drawShootingStar() {
      const interval = 12
      const phase = (elapsed % interval - 4) / 0.9
      if (phase <= 0 || phase >= 1) return

      const cycle = Math.floor(elapsed / interval)
      const px = width * (0.12 + (cycle % 3) * 0.21 + phase * 0.3)
      const py = height * (0.13 + (cycle % 2) * 0.15 + phase * 0.19)
      const length = Math.min(96, width * 0.17)
      const gradient = context.createLinearGradient(px - length, py - length * 0.5, px, py)
      gradient.addColorStop(0, '#b794ff00')
      gradient.addColorStop(1, '#e3ccff')
      context.globalAlpha = Math.sin(phase * Math.PI) * 0.7
      context.strokeStyle = gradient
      context.lineWidth = 1.1
      context.beginPath()
      context.moveTo(px - length, py - length * 0.5)
      context.lineTo(px, py)
      context.stroke()
    }

    function drawPortalDust(portal) {
      context.fillStyle = '#d1abff'
      for (let index = 0; index < starCount; index += 7) {
        const star = stars[index]
        const age = (elapsed * (0.075 + star.depth * 0.037) + star.x) % 1
        const radius = portal.radius * (1 - age * 0.76)
        const angle = star.phase + age * 1.7
        context.globalAlpha = Math.sin(age * Math.PI) * portal.strength * 0.62
        context.fillRect(portal.x + Math.cos(angle) * radius, portal.y + Math.sin(angle) * radius, star.size + 0.3, star.size + 0.3)
      }
    }

    function paint() {
      if (!context || !width || !height) return

      context.clearRect(0, 0, width, height)
      for (let index = 0; index < starCount; index++) {
        const star = stars[index]
        const px = ((star.x * width + star.depth * (elapsed * 1.15 + x * 16)) % width + width) % width
        const drift = elapsed * 0.37 + y * 11 - scrollOffset * 0.045
        const py = ((star.y * height + star.depth * drift) % height + height) % height
        const pulse = star.twinkles ? 0.76 + Math.sin(elapsed * star.speed + star.phase) * 0.24 : 1
        const opacity = star.brightness * pulse
        drawStar(star, px, py, star.color, opacity)
      }
      if (motionEnabled) {
        drawShootingStar()
        if (scene.portal) drawPortalDust(scene.portal)
      }
      context.globalAlpha = 1
    }

    function resize() {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      const ratio = window.devicePixelRatio || 1
      if (!context || !nextWidth || !nextHeight) return

      const scale = Math.min(ratio, 1.5, Math.sqrt(1800000 / (nextWidth * nextHeight)))
      const pixelWidth = Math.max(1, Math.round(nextWidth * scale))
      const pixelHeight = Math.max(1, Math.round(nextHeight * scale))
      if (width === nextWidth && height === nextHeight && canvas.width === pixelWidth && canvas.height === pixelHeight) return
      width = nextWidth
      height = nextHeight
      starCount = Math.min(stars.length, Math.max(180, Math.round(width / 4)))
      canvas.width = pixelWidth
      canvas.height = pixelHeight
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      paint()
    }

    function setParallax(nextX, nextY) {
      x = nextX
      y = nextY
      const formattedX = x.toFixed(4)
      const formattedY = y.toFixed(4)
      hero.style.setProperty('--space-pointer-x', formattedX)
      hero.style.setProperty('--space-pointer-y', formattedY)
      sky.style.setProperty('--space-pointer-x', formattedX)
      sky.style.setProperty('--space-pointer-y', formattedY)
    }

    function updateCardLight() {
      if (!pendingPointer) return
      const { card, px, py } = pendingPointer
      pendingPointer = null

      if (card !== trackedCard) {
        trackedCard?.removeAttribute('data-glow-tracking')
        trackedCard = card
      }
      if (!card) return

      // A project keeps its scroll anchor still while the card inside it tilts.
      const bounds = (card.closest('[data-glow-anchor]') ?? card).getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      const cardX = clampUnit((px - bounds.left) / bounds.width)
      const cardY = clampUnit((py - bounds.top) / bounds.height)
      card.style.setProperty('--card-light-x', `${cardX * 100}%`)
      card.style.setProperty('--card-light-y', `${cardY * 100}%`)
      card.style.setProperty('--card-tilt-x', `${(0.5 - cardY) * 5}deg`)
      card.style.setProperty('--card-tilt-y', `${(cardX - 0.5) * 6}deg`)
      card.setAttribute('data-glow-tracking', '')
    }

    function animate(now) {
      const delta = lastTime === null ? 0 : Math.min(now - lastTime, 64)
      lastTime = now
      elapsed += delta / 1000
      const easing = 1 - Math.exp(-delta / 105)
      scrollOffset += (scene.scrollTop - scrollOffset) * easing
      updateCardLight()
      if (x !== targetX || y !== targetY) {
        const nextX = Math.abs(targetX - x) < 0.001 ? targetX : x + (targetX - x) * easing
        const nextY = Math.abs(targetY - y) < 0.001 ? targetY : y + (targetY - y) * easing
        setParallax(nextX, nextY)
      }
      if (now - lastPaint >= frameInterval) {
        lastPaint = now - ((now - lastPaint) % frameInterval)
        paint()
      }
      frame = window.requestAnimationFrame(animate)
    }

    function syncMotion(event) {
      motionEnabled = !(event?.type === 'change' ? event.matches : motion.matches)
      const running = motionEnabled && !document.hidden
      page.toggleAttribute('data-cosmic-paused', !running)
      if (running && frame === null) {
        lastTime = null
        lastPaint = 0
        frame = window.requestAnimationFrame(animate)
      } else if (!running && frame !== null) {
        window.cancelAnimationFrame(frame)
        frame = null
      }
      if (!motionEnabled) {
        resetPointer()
        setParallax(0, 0)
        scrollOffset = 0
        paint()
      }
    }

    function trackPointer(event) {
      if (!motionEnabled || !finePointer.matches || event.pointerType === 'touch') return
      targetX = clampUnit(event.clientX / Math.max(1, width)) * 2 - 1
      targetY = clampUnit(event.clientY / Math.max(1, height)) * 2 - 1
      pendingPointer = {
        card: event.target.closest?.(pointerCards) ?? null,
        px: event.clientX,
        py: event.clientY,
      }
    }

    function resetPointer() {
      targetX = 0
      targetY = 0
      pendingPointer = null
      trackedCard?.removeAttribute('data-glow-tracking')
      trackedCard = null
    }

    const dimensions = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null
    dimensions?.observe(canvas)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', syncMotion)
    motion.addEventListener('change', syncMotion)
    finePointer.addEventListener('change', resetPointer)
    window.addEventListener('pointermove', trackPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', resetPointer)
    resize()
    syncMotion()

    return () => {
      dimensions?.disconnect()
      resetPointer()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', syncMotion)
      motion.removeEventListener('change', syncMotion)
      finePointer.removeEventListener('change', resetPointer)
      window.removeEventListener('pointermove', trackPointer)
      document.documentElement.removeEventListener('pointerleave', resetPointer)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [pageRef, canvasRef, sceneRef])
}
