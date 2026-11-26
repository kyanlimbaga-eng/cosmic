import { useEffect, useRef } from 'react'
import { Maximize2, X } from 'lucide-react'

export default function ImageLightbox({ project, onClose }) {
  const closeRef = useRef(null)
  const lastFocused = useRef(null)

  useEffect(() => {
    if (!project) return

    lastFocused.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      lastFocused.current?.focus()
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot — fullscreen view`}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm animate-fade-in" aria-hidden="true"></div>

      <div className="relative z-10 max-h-[92vh] w-full max-w-5xl animate-fade-up" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <h3 className="truncate text-sm font-medium text-white">{project.title}</h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen view"
            className="shrink-0 rounded-md bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="overflow-hidden rounded-lg bg-slate-900 shadow-2xl">
          <img
            src={project.image}
            alt={`${project.title} full-size screenshot`}
            className="mx-auto max-h-[80vh] w-auto object-contain"
          />
        </div>
      </div>
    </div>
  )
}
