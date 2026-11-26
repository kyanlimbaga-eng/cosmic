import { useEffect, useRef } from 'react'
import { ExternalLink, Github, Maximize2, X } from 'lucide-react'
import ProjectVisual from './ProjectVisual.jsx'

function ModalSection({ title, children }) {
  return (
    <div>
      <h4 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">{title}</h4>
      <div className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{children}</div>
    </div>
  )
}

export default function ProjectModal({ project, onClose, onExpand }) {
  const closeRef = useRef(null)
  const lastFocused = useRef(null)

  useEffect(() => {
    if (!project) return

    lastFocused.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const focusables = closeRef.current.parentElement.querySelectorAll('button, a[href], input, [tabindex]')
        const list = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'))
        if (!list.length) return
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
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
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in" aria-hidden="true"></div>

      <div
        className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl transition-colors duration-300 animate-fade-up sm:rounded-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/95">
          <h3 id="project-modal-title" className="pr-4 font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
            {project.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-44 border-b border-slate-200 dark:border-slate-800">
          <ProjectVisual image={project.image} alt={`${project.title} screenshot`} projectId={project.id} />
          {project.image && (
            <button
              type="button"
              onClick={() => onExpand(project)}
              aria-label={`View ${project.title} screenshot in fullscreen`}
              className="absolute top-2 right-2 rounded-md bg-slate-950/60 p-2 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/80"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <ModalSection title="Overview">{project.solution}</ModalSection>
          <ModalSection title="Objective">{project.problem}</ModalSection>
          <ModalSection title="My Role">{project.role}</ModalSection>

          {project.techStack && (
            <div>
              <h4 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                Tech Stack
              </h4>
              <dl className="mt-3 space-y-4">
                {Object.entries(project.techStack).map(([group, items]) => (
                  <div key={group}>
                    <dt className="text-xs font-semibold text-slate-900 capitalize dark:text-slate-200">{group}</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
              Key Features
            </h4>
            <ul className="mt-2 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden="true"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                Challenges
              </h4>
              <ul className="mt-2 space-y-2">
                {project.challenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true"></span>
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                What I Learned
              </h4>
              <ul className="mt-2 space-y-2">
                {project.learned.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:brightness-110 active:scale-95"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View on GitHub
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
