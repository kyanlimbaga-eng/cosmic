import { useInView } from '../hooks/useInView.js'

export function SectionTransition() {
  return <div className="cosmic-section-transition" aria-hidden="true" />
}

export function CosmicSection({ id, children }) {
  const { ref, inView } = useInView({ once: false, threshold: 0, rootMargin: '0px' })

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-heading`}
      data-cosmic-visible={inView}
      className="cosmic-section scroll-mt-20 py-20"
    >
      <SectionTransition />
      {children}
    </section>
  )
}

export function GlowCard({ as: Card = 'div', effect, className = '', children, ...props }) {
  return (
    <Card {...props} className={`glow-card ${className}`} data-glow-effect={effect}>
      <span className="glow-card-reflection" aria-hidden="true" />
      {children}
    </Card>
  )
}
