import { BookOpen, Calendar, Compass, MapPin, Target } from 'lucide-react'
import { education } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'
import { CosmicSection, GlowCard } from './cosmic-ui.jsx'

const groups = [
  { icon: BookOpen, title: 'Relevant Coursework', items: education.coursework },
  { icon: Target, title: 'Academic Projects', items: education.academics },
  { icon: Compass, title: 'Focus Areas', items: education.focusAreas },
].filter((g) => g.items.length > 0)

export default function Education() {
  return (
    <CosmicSection id="education">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="education-heading" eyebrow="04 / Education" title="Education" description="My academic background in information technology." />

        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal>
            <GlowCard effect="nebula" className="rounded-xl p-5 sm:p-8">
              <ol className="cosmic-timeline experience-timeline education-timeline">
              <li data-timeline-step className="experience-step relative pl-8 sm:pl-10">
              <span data-timeline-marker className="experience-marker planetary-node absolute z-10 grid size-4 place-items-center rounded-full border-2" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{education.degree}</h3>
                <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-400">
                  {education.status}
                </span>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">{education.school}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {education.location}
                </span>
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {education.startYear} — {education.endYear}
              </p>

              </li>
              <li data-timeline-step className="experience-step relative pl-8 sm:pl-10">
              <span data-timeline-marker className="experience-marker planetary-node absolute z-10 grid size-4 place-items-center rounded-full border-2" aria-hidden="true" />
              <div className="grid gap-5 sm:grid-cols-2">
                {groups.map(({ icon: Icon, title, items }) => (
                  <div key={title} className="education-module rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                      {title}
                    </h4>
                    <ul className="mt-2.5 space-y-1.5">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-500" aria-hidden="true"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              </li>
              </ol>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </CosmicSection>
  )
}
