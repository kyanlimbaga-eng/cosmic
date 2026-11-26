import { skills } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-16 border-t border-slate-200/60 py-20 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 / Skills"
          title="Technical Skills"
          description="Technologies I have used in coursework, personal projects, and hands-on building."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((category, ci) => (
            <Reveal key={category.id} delay={ci * 90}>
              <div className="skill-card relative h-full overflow-hidden rounded-lg border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
                <h3 className="font-mono text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-white">
                  {category.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden="true"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
