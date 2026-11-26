import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import { experience } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'

const typeStyles = {
  Academic: 'bg-violet-500/10 text-violet-700 dark:text-violet-400',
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
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-16 border-t border-slate-200/60 py-20 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 / Experience"
          title="Experience"
          description="Project-based and practical experience — the work I have actually built and delivered."
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-slate-200 sm:left-5 dark:bg-slate-800" aria-hidden="true"></div>
          <ol className="space-y-8">
            {experience.map((entry, i) => (
              <li key={i} className="relative pl-12 sm:pl-16">
                <Reveal delay={i * 90}>
                  <span className="absolute top-1 left-2.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-600 bg-white sm:left-3.5 dark:bg-slate-950" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                  </span>
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow-md sm:p-6 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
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
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
