import { ArrowUpRight, ExternalLink, Github, Info, Maximize2 } from 'lucide-react'
import { projects } from '../data/site.js'
import { useInView } from '../hooks/useInView.js'
import ProjectVisual from './ProjectVisual.jsx'
import { Reveal, SectionHeading } from './ui.jsx'
import { CosmicSection, GlowCard } from './cosmic-ui.jsx'

function ProjectPreview({ project, onSelect, onExpand }) {
  const { ref, inView } = useInView()

  return (
    <div className="project-preview relative mx-4 rounded-xl border sm:mx-5">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="project-preview-button group block w-full cursor-pointer rounded-xl px-2.5 pt-2.5 pb-1.5 text-left sm:px-3 sm:pt-3"
        aria-label={`View details for ${project.title}`}
      >
        <div ref={ref} data-in-view={inView} className="project-image-frame relative">
          <div className="aspect-[2/1] overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-slate-950">
            <div className="h-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.045] motion-safe:group-focus-visible:scale-[1.045]">
              <ProjectVisual
                image={project.image}
                alt={`${project.title} screenshot`}
                projectId={project.id}
                crop={project.preview?.crop}
              />
            </div>
          </div>
          <svg className="project-frame-trace pointer-events-none absolute inset-0 size-full" aria-hidden="true" focusable="false">
            <rect x="1" y="1" rx="7" pathLength="1" />
          </svg>
        </div>
        <span className="project-accent mt-1 flex min-h-9 w-fit items-center gap-1.5 ps-1 pe-12 text-xs font-semibold group-hover:underline">
          View details
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </button>
      {project.image && (
        <button
          type="button"
          onClick={() => onExpand(project)}
          aria-label={`View ${project.title} screenshot in fullscreen`}
          className="project-accent absolute right-2 bottom-1.5 grid size-9 cursor-pointer place-items-center rounded-lg border border-white/70 bg-white/80 transition-colors hover:bg-white dark:border-white/10 dark:bg-slate-900/80 dark:hover:bg-slate-800"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default function Projects({ onSelect, onExpand }) {
  return (
    <CosmicSection id="projects">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="projects-heading"
          eyebrow="03 / Projects"
          title="Featured Projects"
          description="Practical software I’ve built or helped maintain, and the problems each project solves."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={(i % 2) * 100} className="min-w-0" data-glow-anchor>
            <GlowCard as="article" effect="hologram"
              id={project.id}
              data-accent={project.preview?.accent}
              className="project-card flex h-full scroll-mt-24 flex-col rounded-2xl"
            >
              <div className="px-4 pt-5 pb-4 sm:px-5">
                <p className="project-accent flex items-center gap-2 font-mono text-xs font-medium tracking-wide uppercase">
                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
                  {project.preview?.label ?? 'Project'}
                </p>
                <h3 className="mt-2 font-display text-lg leading-tight font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">{project.subtitle}</p>
              </div>

              <ProjectPreview project={project} onSelect={onSelect} onExpand={onExpand} />

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.tagline}</p>

                <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700/60 dark:bg-slate-800/50">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-200">Problem solved</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{project.problem}</p>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <span className="project-accent mt-1.5 size-1 shrink-0 rounded-full bg-current" aria-hidden="true"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="project-badges mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, ti) => (
                    <span
                      key={tech}
                      style={{ '--badge-phase': `${-ti * 0.45}s` }}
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
            </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </CosmicSection>
  )
}
