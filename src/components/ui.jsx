import { useInView } from '../hooks/useInView.js'

export function Reveal({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        'transition-all duration-700 ease-out will-change-transform',
        inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <Reveal>
      <div className="mx-auto max-w-2xl text-center">
        <p id={id} className="font-mono text-sm font-medium tracking-widest text-brand uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-[2.5rem] dark:text-white">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
        )}
      </div>
    </Reveal>
  )
}
