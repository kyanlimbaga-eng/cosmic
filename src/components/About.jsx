import { GraduationCap, Lightbulb, Rocket, Wrench } from 'lucide-react'
import { about, site } from '../data/site.js'
import { Reveal, SectionHeading } from './ui.jsx'
import { CosmicSection, GlowCard } from './cosmic-ui.jsx'

const highlights = [
  { icon: GraduationCap, text: 'BSIT student with hands-on, project-based experience' },
  { icon: Lightbulb, text: 'Problem-solver who designs solutions from requirements' },
  { icon: Wrench, text: 'Builds practical, database-driven applications' },
  { icon: Rocket, text: 'Actively looking for internships and entry-level roles' },
]

export default function About() {
  return (
    <CosmicSection id="about">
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

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 85}>
                <GlowCard effect="nebula" className="h-full rounded-xl p-5">
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{text}</p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </CosmicSection>
  )
}
