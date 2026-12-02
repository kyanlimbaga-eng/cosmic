import { useState } from 'react'
import { skills } from '../data/site.js'
import SkillIcon from './SkillIcon.jsx'
import { Reveal, SectionHeading } from './ui.jsx'
import { CosmicSection, GlowCard } from './cosmic-ui.jsx'

function SkillCategory({ category }) {
  const [active, setActive] = useState(null)
  const spacing = 40

  return (
    <GlowCard className="skill-card relative h-full rounded-xl p-6">
      <h3 className="font-mono text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-white">{category.title}</h3>
      <div className="skill-network mt-4">
        <svg className="skill-connections" viewBox={`0 0 32 ${category.items.length * spacing}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {category.items.slice(1).map((item, i) => (
            <g key={item.name} data-connected={active === i || active === i + 1}>
              <path d={`M16 ${i * spacing + 20} Q${i % 2 ? 30 : 2} ${i * spacing + 40} 16 ${(i + 1) * spacing + 20}`} />
              <path className="skill-connection-signal" d={`M16 ${i * spacing + 20} Q${i % 2 ? 30 : 2} ${i * spacing + 40} 16 ${(i + 1) * spacing + 20}`} pathLength="100" />
            </g>
          ))}
        </svg>
        <ul>
          {category.items.map(({ name, icon }, i) => (
            <li key={name}>
              <button
                type="button"
                className="skill-node"
                data-connected={active !== null && Math.abs(active - i) <= 1}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                style={{ '--skill-phase': `${-i * 0.6}s` }}
              >
                <span className="skill-orb"><SkillIcon icon={icon} className="size-5 shrink-0" /></span>
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </GlowCard>
  )
}

export default function Skills() {
  return (
    <CosmicSection id="skills">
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
              <SkillCategory category={category} />
            </Reveal>
          ))}
        </div>
      </div>
    </CosmicSection>
  )
}
