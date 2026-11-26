import { GraduationCap, Lightbulb, Rocket, Wrench } from 'lucide-react'
import { about, site } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'

const highlights = [
  { icon: GraduationCap, text: 'BSIT student with hands-on, project-based experience' },
  { icon: Lightbulb, text: 'Problem-solver who designs solutions from requirements' },
  { icon: Wrench, text: 'Builds practical, database-driven applications' },
  { icon: Rocket, text: 'Actively looking for internships and entry-level roles' },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-16 border-t border-slate-200/60 py-20 dark:border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="about-heading" eyebrow="01 / About" title="About Me" description={site.role} underline />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {about.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, text }, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                >
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
