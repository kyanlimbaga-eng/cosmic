import { useEffect, useState } from 'react'
import { navLinks } from '../data/site.js'

export function useScrollSpy(sectionIds, offset = 120) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + offset
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= pos) current = id
      }
      if (current !== active) setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sectionIds, active, offset])

  return active
}
