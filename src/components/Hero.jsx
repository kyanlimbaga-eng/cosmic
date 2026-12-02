import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site.js'
import SpaceBackdrop from './SpaceBackdrop.jsx'
import TechnologyConstellation from './TechnologyConstellation.jsx'

const nameParts = site.name.trim().split(/\s+/)
const nameBreak = Math.max(1, nameParts.length - 2)
const socials = [
  { label: 'GitHub profile', href: site.github, Icon: Github },
  { label: 'LinkedIn profile', href: site.linkedin, Icon: Linkedin },
  { label: 'Send email', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`, Icon: Mail },
]

export default function Hero() {
  return (
    <section id="top" className="hero space-hero dark" aria-labelledby="hero-heading">
      <SpaceBackdrop />
      <div className="space-hero-layout mx-auto max-w-6xl px-4 sm:px-6">
        <div className="space-hero-copy min-w-0">
          <span className="space-availability space-enter">
            <span aria-hidden="true" />
            {site.availability}
          </span>

          <h1 id="hero-heading" className="space-hero-heading space-enter">
            <span>{nameParts.slice(0, nameBreak).join(' ')}</span>{' '}
            <span className="space-hero-name-accent">{nameParts.slice(nameBreak).join(' ')}</span>
          </h1>
          <p className="space-hero-role space-enter">{site.role}</p>
          <p className="space-hero-intro space-enter">{site.tagline}</p>

          <div className="space-hero-actions space-enter">
            <a href="#projects" className="space-button space-button-primary">
              View My Projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href={site.resumeUrl} download={site.resumeFileName} className="space-button">
              Download Resume
              <Download className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="space-hero-socials space-enter">
            <span>Find me on</span>
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <TechnologyConstellation />
      </div>
    </section>
  )
}
