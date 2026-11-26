import { ExternalLink, Github, Info, LayoutGrid, Maximize2 } from 'lucide-react'
import { projects } from '../data/site.js'
import ProjectVisual from './ProjectVisual.jsx'
import { Reveal, SectionHeading } from './ui.jsx'

export default function Projects({ onSelect, onExpand }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-16 border-t border-slate-200/60 py-20 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 / Projects"
          title="Featured Projects"
          description="Real projects I designed and built — each one solves a practical problem from start to finish."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 100}>
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/30">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => onSelect(project)}
                    className="group relative block h-44 w-full overflow-hidden border-b border-slate-200 text-left dark:border-slate-800"
                    aria-label={`View details for ${project.title}`}
                  >
                    <ProjectVisual image={project.image} alt={`${project.title} screenshot`} projectId={project.id} />
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all duration-300 group-hover:bg-slate-900/40 group-hover:opacity-100 group-focus-visible:bg-slate-900/40 group-focus-visible:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow">
                        <Info className="h-3.5 w-3.5" aria-hidden="true" />
                        View Details
                      </span>
                    </span>
                  </button>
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

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                    <LayoutGrid className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{project.subtitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.tagline}</p>

                  <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700/60 dark:bg-slate-800/50">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">Problem solved</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{project.problem}</p>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-400 dark:hover:bg-slate-800"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-blue-600 px-3 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-500 dark:hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelect(project)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white shadow-md shadow-blue-600/25 transition-all duration-300 hover:brightness-110 active:scale-95"
                    >
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      Details
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
