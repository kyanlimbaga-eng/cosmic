import { ArrowUpRight, CodeXml, Orbit } from 'lucide-react'
import { skills } from '../data/site.js'
import SkillIcon from './SkillIcon.jsx'

const technologies = skills.flatMap(({ items }) => items)
const featuredNames = ['React', 'Python', 'Django', 'MySQL', 'JavaScript', 'FastAPI']
const featured = technologies.filter(({ name }) => featuredNames.includes(name))
const remaining = technologies.filter(({ name }) => !featuredNames.includes(name))
const orbits = [
  { radius: 72, start: -90, items: featured },
  { radius: 124, start: -69, items: remaining.slice(0, 8) },
  { radius: 173, start: -96, items: remaining.slice(8) },
].map(({ radius, start, items }) => ({
  radius,
  nodes: items.map((skill, index) => {
    const angle = (start + index * 360 / items.length) * Math.PI / 180
    return { ...skill, x: 200 + Math.cos(angle) * radius, y: 200 + Math.sin(angle) * radius }
  }),
}))

const connections = orbits.flatMap(({ nodes }, layer) => {
  const inner = orbits[layer - 1]?.nodes
  if (!inner?.length) return []

  return nodes.map(({ x, y, name }) => {
    const closest = inner.reduce((nearest, node) =>
      Math.hypot(x - node.x, y - node.y) < Math.hypot(x - nearest.x, y - nearest.y) ? node : nearest,
    )
    return { name, x, y, toX: closest.x, toY: closest.y }
  })
})

function ConstellationLines() {
  return (
    <svg viewBox="0 0 400 400" className="constellation-lines" aria-hidden="true" focusable="false">
      <g fill="none">
        <path d="M 25 200 H 375 M 200 25 V 375 M 77 77 L 323 323 M 77 323 L 323 77" stroke="#b794ff" strokeOpacity=".13" strokeDasharray="3 6" />
        <circle cx="200" cy="200" r="188" stroke="#b794ff" strokeOpacity=".19" strokeDasharray="1 7" />
        <circle cx="200" cy="200" r="47" stroke="#22d3ee" strokeOpacity=".22" strokeDasharray="2 6" />
        {orbits.map(({ radius }, layer) => (
          <circle
            key={radius}
            cx="200"
            cy="200"
            r={radius}
            stroke={layer === 0 ? '#22d3ee' : '#b794ff'}
            strokeOpacity={layer === 0 ? '.34' : '.26'}
            strokeDasharray={layer === 1 ? '4 5' : undefined}
          />
        ))}
        <circle className="constellation-orbit-trace" cx="200" cy="200" r="173" pathLength="1000" stroke="#a588ff" strokeWidth="1.6" strokeOpacity=".65" strokeDasharray="115 385 45 455" />
        <circle className="constellation-orbit-trace constellation-orbit-trace-inner" cx="200" cy="200" r="72" pathLength="1000" stroke="#7ee5ff" strokeWidth="1.3" strokeOpacity=".7" strokeDasharray="85 415 55 445" />
        {connections.map(({ name, x, y, toX, toY }) => (
          <line key={name} x1={x} y1={y} x2={toX} y2={toY} stroke="#b794ff" strokeOpacity=".24" />
        ))}
      </g>
      <g fill="#e7daff" opacity=".62">
        <circle cx="77" cy="77" r="1.8" />
        <circle cx="323" cy="323" r="1.8" />
        <circle cx="200" cy="28" r="1.8" />
        <circle cx="200" cy="372" r="1.8" />
        <circle cx="25" cy="200" r="1.8" />
        <circle cx="375" cy="200" r="1.8" />
      </g>
    </svg>
  )
}

export default function TechnologyConstellation() {
  return (
    <figure className="tech-constellation" aria-labelledby="constellation-heading">
      <figcaption className="constellation-caption">
        <span id="constellation-heading" className="constellation-title">
          <Orbit className="size-4" aria-hidden="true" />
          Tech constellation
        </span>
        <span className="constellation-count">{technologies.length} technologies</span>
      </figcaption>
      <div className="constellation-stage">
        <div className="constellation-map">
          <ConstellationLines />
          <span className="constellation-core" aria-hidden="true">
            <CodeXml className="size-1/2" />
          </span>
          <ul className="constellation-nodes" role="list" aria-label="Technologies">
            {orbits.flatMap(({ nodes }, layer) => nodes.map(({ name, icon, x, y }, index) => (
              <li
                key={name}
                className="constellation-node"
                data-orbit={layer}
                data-label-edge={x < 75 ? 'left' : x > 325 ? 'right' : undefined}
                style={{
                  left: `${x / 4}%`,
                  top: `${y / 4}%`,
                  '--node-delay': `${180 + layer * 120 + index * 36}ms`,
                  '--node-duration': `${3.6 + (index % 5) * 0.55}s`,
                  '--node-phase': `-${(layer + index) * 0.71}s`,
                }}
              >
                <div className="constellation-float">
                  <span className="constellation-tile">
                    <SkillIcon icon={icon} className="constellation-icon" />
                  </span>
                  <span className="constellation-label">{name}</span>
                </div>
              </li>
            )))}
          </ul>
        </div>
      </div>
      <div className="constellation-footer">
        <a href="#skills">
          Explore technical skills
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </figure>
  )
}
