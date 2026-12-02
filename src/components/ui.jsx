import { useInView } from '../hooks/useInView.js'

export function Reveal({ as: Wrapper = 'div', children, delay = 0, className = '', ...props }) {
  const { ref, inView, hasBeenInView } = useInView({ threshold: 0, once: false, rootMargin: '0px' })

  // Observe the outer box so the content's movement can't retrigger the fade.
  return (
    <Wrapper
      {...props}
      ref={ref}
      data-in-view={inView}
      data-has-been-in-view={hasBeenInView}
      style={{ '--reveal-delay': `${delay}ms` }}
      className={`scroll-reveal ${className}`}
    >
      <div className="scroll-reveal-content h-full">{children}</div>
    </Wrapper>
  )
}

function SectionUnderline() {
  const { ref, inView } = useInView()

  return <span ref={ref} data-in-view={inView} className="section-underline" aria-hidden="true"></span>
}

export function SectionHeading({ eyebrow, title, description, id, underline = false }) {
  return (
    <Reveal>
      <div className="section-heading mx-auto max-w-2xl text-center">
        <p className="font-mono text-sm font-medium tracking-widest text-brand uppercase">
          {eyebrow}
        </p>
        <h2 id={id} className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-[2.5rem] dark:text-white">
          {title}
        </h2>
        {underline && <SectionUnderline />}
        {description && (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
        )}
      </div>
    </Reveal>
  )
}
