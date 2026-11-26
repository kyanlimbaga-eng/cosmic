import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/site.js'
import { Reveal } from './ui.jsx'

const codeLines = [
  { indent: 0, html: '<span class="text-purple-500 dark:text-purple-400">const</span> <span class="text-sky-600 dark:text-sky-300">developer</span> <span class="text-slate-400">=</span> <span class="text-slate-400">{</span>' },
  { indent: 1, html: '<span class="text-slate-400">name:</span> <span class="text-emerald-600 dark:text-emerald-400">"' + site.name + '"</span><span class="text-slate-400">,</span>' },
  { indent: 1, html: '<span class="text-slate-400">status:</span> <span class="text-emerald-600 dark:text-emerald-400">"open to work"</span><span class="text-slate-400">,</span>' },
  { indent: 1, html: '<span class="text-slate-400">focus:</span> <span class="text-slate-400">[</span> <span class="text-emerald-600 dark:text-emerald-400">"web apps"</span><span class="text-slate-400">,</span>' },
  { indent: 2, html: '<span class="text-emerald-600 dark:text-emerald-400">"databases"</span><span class="text-slate-400">,</span> <span class="text-emerald-600 dark:text-emerald-400">"problem solving"</span> <span class="text-slate-400">]</span><span class="text-slate-400">,</span>' },
  { indent: 1, html: '<span class="text-slate-400">learning:</span> <span class="text-slate-300 dark:text-slate-500">true</span><span class="text-slate-400">,</span>' },
  { indent: 0, html: '<span class="text-slate-400">};</span>' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-500/10"></div>
        <div className="absolute bottom-[-20%] left-[-10%] h-[360px] w-[360px] rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/10"></div>
        <div
          className="absolute inset-0 text-slate-400/70 dark:text-slate-600/60"
          style={{
            backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at 50% 30%, black, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black, transparent 72%)',
          }}
        ></div>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24 lg:pb-24">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              {site.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-6xl lg:text-7xl dark:text-white">
              {site.name}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-3 text-lg font-medium text-blue-600 sm:text-xl dark:text-blue-400">{site.role}</p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">{site.tagline}</p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:brightness-110 active:scale-95"
              >
                View My Projects
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={site.resumeUrl}
                download={site.resumeFileName}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:border-slate-400 hover:shadow-md active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500"
              >
                Download Resume
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex items-center gap-3">
              <span className="text-sm text-slate-500 dark:text-slate-500">Find me on</span>
              <div className="flex gap-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-md border border-slate-300 bg-white p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-md border border-slate-300 bg-white p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email"
                  className="rounded-md border border-slate-300 bg-white p-2.5 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={300} className="hidden lg:block">
          <div className="rounded-xl border border-slate-200 bg-white shadow-lg shadow-blue-600/5 transition-shadow duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">
            <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true"></span>
              <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true"></span>
              <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true"></span>
              <span className="ml-3 font-mono text-xs text-slate-400">developer.js</span>
            </div>
            <div className="p-5 font-mono text-sm leading-7">
              {codeLines.map((line, i) => (
                <div key={i} className="whitespace-pre" style={{ paddingLeft: `${line.indent * 1.25}rem` }} dangerouslySetInnerHTML={{ __html: line.html }} />
              ))}
              <div className="mt-2 whitespace-pre font-mono text-sm">
                <span className="text-slate-400">// </span>
                <span className="text-emerald-600 dark:text-emerald-400">"building real software since day one"</span>
              </div>
              <div className="mt-1 flex items-center gap-2 font-mono text-sm">
                <span className="text-emerald-500">➜</span>
                <span className="text-slate-300 dark:text-slate-500">~</span>
                <span className="inline-block h-4 w-2 animate-pulse bg-blue-500 dark:bg-blue-400"></span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
