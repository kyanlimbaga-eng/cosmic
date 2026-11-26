import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks, site } from '../data/site.js'
import { useScrollSpy } from '../hooks/useScrollSpy.js'

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [pill, setPill] = useState(null)
  const listRef = useRef(null)
  const active = useScrollSpy(navLinks.map((l) => l.href.slice(1)))

  // Measure the active link so the indicator can slide between items.
  useEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector('[data-active="true"]')
      if (!el) {
        setPill(null)
        return
      }
      setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [active])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const linkClass = (id) =>
    `relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      active === id
        ? 'text-blue-700 dark:text-blue-300'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
    }`

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85'
          : 'border-b border-transparent bg-transparent',
      ].join(' ')}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-lg font-semibold text-slate-900 dark:text-white"
          aria-label={`${site.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-sm text-white dark:bg-slate-100 dark:text-slate-900">
            {site.initials}
          </span>
          <span className="hidden sm:inline">{site.name.split(' ')[0]}</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center gap-1 lg:flex">
          {pill && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-md bg-blue-600/10 transition-all duration-300 ease-out dark:bg-blue-500/15"
              style={{ left: pill.left, top: pill.top, width: pill.width, height: pill.height }}
            >
              <span className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-linear-to-r from-blue-600 to-violet-500"></span>
            </span>
          )}
          {navLinks.map((link) => (
            <li key={link.href} data-active={active === link.href.slice(1)}>
              <a href={link.href} className={linkClass(link.href.slice(1))}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>

          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="hidden rounded-md bg-brand px-4 py-2 text-sm font-medium text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:brightness-110 hover:shadow-lg active:scale-95 md:inline-block"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-slate-600 transition-colors hover:bg-slate-200/70 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pt-2 pb-4 shadow-lg transition-colors duration-300 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                    active === link.href.slice(1)
                      ? 'bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.resumeUrl}
            download={site.resumeFileName}
            className="mt-3 block rounded-md bg-brand px-4 py-2.5 text-center text-sm font-medium text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:brightness-110 active:scale-95"
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
