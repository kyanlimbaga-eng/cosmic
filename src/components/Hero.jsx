import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site.js'
import ChatbotPreview from './ChatbotPreview.jsx'

export default function Hero() {
  return (
    <section id="top" className="hero relative isolate overflow-hidden pt-16">
      <div className="relative mx-auto grid max-w-2xl items-center gap-7 px-4 pt-8 pb-12 sm:px-6 sm:pt-14 lg:max-w-6xl lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-14 lg:pt-24 lg:pb-24">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true"></span>
            {site.availability}
          </span>

          <h1 className="mt-5 bg-linear-to-br from-slate-950 via-indigo-800 to-violet-700 bg-clip-text font-display text-[clamp(2.5rem,7.5vw,4.25rem)] leading-[1.04] font-extrabold tracking-[-0.055em] text-balance text-transparent lg:text-[clamp(3.4rem,5.3vw,4.5rem)] dark:from-white dark:via-indigo-200 dark:to-violet-400 forced-colors:bg-none forced-colors:text-[CanvasText]">
            {site.name}
          </h1>
          <p className="mt-3 text-base font-semibold text-indigo-700 sm:text-xl dark:text-indigo-300">{site.role}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">{site.tagline}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-3.5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 sm:px-5"
            >
              View My Projects
              <ArrowDown className="size-4 transition-transform motion-safe:group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={site.resumeUrl}
              download={site.resumeFileName}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-300 hover:shadow-md sm:px-5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400/60"
            >
              Download Resume
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="w-full min-w-0 max-w-lg lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none">
          <ChatbotPreview />
        </div>

        <div className="flex items-center gap-3 lg:col-start-1 lg:row-start-2 lg:self-start">
          <span className="text-sm text-slate-600 dark:text-slate-400">Find me on</span>
          <div className="flex gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 motion-safe:hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400/50 dark:hover:text-white"
            >
              <Github className="size-5" aria-hidden="true" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 motion-safe:hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400/50 dark:hover:text-white"
            >
              <Linkedin className="size-5" aria-hidden="true" />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send email"
              className="rounded-lg border border-slate-300 bg-white/80 p-2.5 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 motion-safe:hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-indigo-400/50 dark:hover:text-white"
            >
              <Mail className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
