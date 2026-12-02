import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import { experience } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'
import { CosmicSection, GlowCard } from './cosmic-ui.jsx'

const typeStyles = {
  Capstone: 'bg-violet-500/10 text-violet-700 dark:text-violet-400',
  Personal: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Internship: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  OJT: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  Freelance: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Volunteer: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  Organization: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  Client: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
}

export default function Experience() {
  return (
    <CosmicSection id="experience">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="experience-heading"
          eyebrow="05 / Experience"
          title="Experience"
          description="Project-based and practical experience — the work I have actually built and delivered."
        />

        <ol className="cosmic-timeline experience-timeline mx-auto mt-12 max-w-3xl">
          {experience.map((entry, i) => (
            <li key={i} data-timeline-step className="experience-step relative pl-10 sm:pl-14">
              <span data-timeline-marker className="experience-marker planetary-node absolute z-10 grid size-4 place-items-center rounded-full border-2 bg-white dark:bg-slate-950" aria-hidden="true"></span>
              <Reveal delay={(i % 3) * 90}>
              <GlowCard effect="mission" className="mission-log rounded-xl p-5 sm:p-6">
                <p className="mission-label mb-3"><span aria-hidden="true" /> Mission log / {String(i + 1).padStart(2, '0')}</p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{entry.title}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyles[entry.type] || typeStyles.Academic}`}>
                    {entry.type}
                  </span>
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    {entry.organization}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {entry.period}
                  </span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{entry.description}</p>
                {entry.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </GlowCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </CosmicSection>
  )
}
