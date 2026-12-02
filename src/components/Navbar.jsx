import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navLinks, site } from '../data/site.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'

const sectionIds = navLinks.map(({ href }) => href.slice(1))

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [overHero, setOverHero] = useState(true)
  const [pill, setPill] = useState(null)
  const navRef = useRef(null)
  const listRef = useRef(null)
  const menuButtonRef = useRef(null)
  const active = useScrollSpy(sectionIds)

  // Measure the active link so a single indicator can slide between items.
  useEffect(() => {
    const list = listRef.current
    const item = list.querySelector('[data-active="true"]')
    if (!item) {
      setPill(null)
      return
    }

    const measure = () => {
      setPill({ left: item.offsetLeft, top: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight })
    }
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : null
    observer?.observe(item)
    observer?.observe(list)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [active])

  useEffect(() => {
    const hero = document.getElementById('top')
    const nav = navRef.current
    const update = () => setOverHero((hero?.getBoundingClientRect().bottom ?? 0) > nav.offsetHeight)
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null
    if (hero) observer?.observe(hero)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    const desktop = window.matchMedia('(min-width: 64rem)')
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    function onBreakpoint() {
      if (desktop.matches) setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50" data-over-hero={overHero} data-menu-open={open}>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="site-nav-layout relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:grid"
      >
        <a href="#top" className="site-nav-home justify-self-start" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <span className="site-nav-monogram">{site.initials}</span>
          <span className="hidden sm:inline">{site.name.split(' ')[0]}</span>
        </a>

        <ul ref={listRef} className="site-nav-menu relative hidden items-center gap-1 lg:flex">
          {pill && <li aria-hidden="true" className="site-nav-indicator" style={pill} />}
          {navLinks.map((link) => {
            const selected = active === link.href.slice(1)
            return (
              <li key={link.href} data-active={selected}>
                <a href={link.href} className="site-nav-link" aria-current={selected ? 'location' : undefined}>
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="site-nav-resume hidden items-center gap-1.5 md:inline-flex"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Resume
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((previous) => !previous)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="site-nav-icon grid lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="site-nav-mobile px-4 pt-3 pb-4 lg:hidden">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.href.slice(1) ? 'location' : undefined}
                  className="site-nav-link site-nav-mobile-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="site-nav-resume mt-3 flex items-center justify-center gap-2"
          >
            <Download className="size-4" aria-hidden="true" />
            Download Resume
          </a>
        </nav>
      )}
      <div className="page-scroll-progress" aria-hidden="true" />
    </header>
  )
}
